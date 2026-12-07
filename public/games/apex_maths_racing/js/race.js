// The race: player physics, AI drivers, pit stops, laps, cameras and rendering.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Track, engineAccel } from './track.js';
import { setupSky, buildScenery, applyElevation } from './scenery.js';
import { buildCar, animateCar, setTyreCompound, TYRES, CRITICAL_TYRE_WEAR, needsTyres, tyreGrip, tyreWear } from './carModel.js';
import { TEAMS, CARS, DRIVERS, DIFFICULTY, DRIVER_STYLES } from './data.js';
import { makeQuestion, checkAnswer } from './maths.js';
import { RaceAudio } from './audio.js';
import { Hud } from './hud.js';
import { setMaxAnisotropy } from './textures.js';
import { playerTeam } from './liveries.js';
import { applyRewardAppearance } from './rewards.js';

const clamp = THREE.MathUtils.clamp;
const wrapAngle = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const WHEELBASE = 3.6, CAR_HALF_W = 1.0;

export class Race {
  constructor({ container, circuit, settings, save, onFinish, onQuit, onSave }) {
    Object.assign(this, { container, circuit, settings, save, onFinish, onQuit, onSave });
    this.keys = {};
    this.time = 0; this.raceTime = 0; this.state = 'grid'; this.stateT = 0;
    this.camMode = settings.camera || 'chase';
    this.paused = false; this.disposed = false;
    this.totalLaps = settings.laps;
    this.mode = settings.mode || 'race';          // 'race' | 'timetrial' | 'championship'
    this.wet = settings.weather === 'rain';
    this.questions = { asked: 0, correct: 0 };

    this.track = new Track(circuit);
    this.setupRenderer();
    this.setupScene();
    this.setupCars();
    this.hud = new Hud(container, this);
    this.audio = new RaceAudio();
    this.bindInput();
    this.clock = new THREE.Clock();
    this.hud.message(this.mode === 'timetrial' ? `TIME TRIAL · ${circuit.name} · ${this.ghost ? 'beat your ghost: ' + fmtLap(this.ghost.time) : 'set a lap to create your ghost'}`
      : `${circuit.name} · ${this.totalLaps} laps · ${this.wet ? 'WET RACE: intermediates fitted' : 'Pit once for new tyres!'}`, 4);
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  // ---------- setup ----------
  // Wet weather look: grey sky, mist, a shiny wet road and falling rain around the camera.
  setupRain(night) {
    const scene = this.scene;
    scene.traverse((o) => { if (o.material?.uniforms?.turbidity) o.visible = false; }); // hide the blue sky
    const grey = night ? 0x10151c : 0x7d8792;
    scene.background = new THREE.Color(grey);
    scene.fog = new THREE.Fog(grey, night ? 30 : 45, night ? 500 : 750);
    this.sun.intensity *= night ? 0.6 : 0.35; this.hemi.intensity *= night ? 0.9 : 1.3;
    this.renderer.toneMappingExposure *= 0.9;
    const seen = new Set();
    this.roadGroup.traverse((o) => {
      const m = o.material; if (!m || seen.has(m) || !('roughness' in m)) return; seen.add(m);
      m.roughness = Math.min(m.roughness, 0.25); m.metalness = Math.max(m.metalness || 0, 0.15); // standing water shine
    });
    const N = this.settings.quality === 'low' ? 1500 : 3500, pos = new Float32Array(N * 6);
    this.rainDrops = { N, pos, seed: [] };
    for (let i = 0; i < N; i++) this.rainDrops.seed.push([Math.random() * 60 - 30, Math.random() * 30, Math.random() * 60 - 30]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rainMesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: night ? 0x8899aa : 0xc9d6e2, transparent: true, opacity: 0.45, fog: false }));
    this.rainMesh.frustumCulled = false; this.rainMesh.userData.noWarp = true;
    scene.add(this.rainMesh);
  }
  updateRain(dt) {
    const R = this.rainDrops, c = this.camera.position, pos = R.pos;
    for (let i = 0; i < R.N; i++) {
      const d = R.seed[i]; d[1] -= dt * 22; if (d[1] < -2) d[1] += 30;
      const x = c.x + ((d[0] - c.x * 0.0) % 60 + 60) % 60 - 30, z = c.z + ((d[2]) % 60 + 60) % 60 - 30, y = c.y + d[1] - 8;
      pos.set([x, y, z, x + 0.05, y - 0.7, z + 0.05], i * 6);
    }
    this.rainMesh.geometry.attributes.position.needsUpdate = true;
  }
  setupRenderer() {
    const high = this.settings.quality !== 'low';
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: !high, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio, high ? 2 : 1));
    r.setSize(innerWidth, innerHeight);
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = this.settings.time === 'night' ? 1.0 : 0.85;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    setMaxAnisotropy(r.capabilities.getMaxAnisotropy());
    r.domElement.className = 'race-canvas';
    this.container.appendChild(r.domElement);
    this.camera = new THREE.PerspectiveCamera(64, innerWidth / innerHeight, 0.1, 12000);
    this.onResize = () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      this.composer?.setSize(innerWidth, innerHeight);
    };
    addEventListener('resize', this.onResize);
  }

  setupScene() {
    const night = this.settings.time === 'night', high = this.settings.quality !== 'low';
    const scene = this.scene = new THREE.Scene();
    this.sunDir = setupSky(scene, this.renderer, this.circuit, night);
    scene.environmentIntensity = night ? 0.5 : 0.6;
    this.hemi = new THREE.HemisphereLight(night ? 0xb8c8ff : 0xdcecff, night ? 0x40485a : 0x5d6b4c, night ? 1.4 : 0.6);
    scene.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(night ? 0xcfdcff : 0xfff0d8, night ? 1.4 : 3.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(high ? 2048 : 1024, high ? 2048 : 1024);
    Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 1, far: 500 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
    scene.add(sun, sun.target);

    this.roadGroup = new THREE.Group(); scene.add(this.roadGroup);
    this.track.buildRoad(this.roadGroup, { night, showLine: this.settings.racingLine });

    // teams: player first, then five rivals
    const baseTeam = TEAMS[CARS[this.save.car].team];
    this.teams = [applyRewardAppearance(playerTeam(this.save), this.save), ...TEAMS.filter((t) => t !== baseTeam).slice(0, 5)];
    this.scenery = buildScenery(this.track, scene, { night, quality: this.settings.quality, boxTeams: this.teams, playerBox: 0 });

    applyElevation(this.track, scene); // hills (before the cars, rain and ghost are added)
    if (this.wet) this.setupRain(night);

    if (high) {
      const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 });
      this.composer = new EffectComposer(this.renderer, rt);
      this.composer.addPass(new RenderPass(scene, this.camera));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), night ? 0.75 : 0.22, 0.45, night ? 0.6 : 0.92);
      this.composer.addPass(this.bloom);
      this.composer.addPass(new OutputPass());
    }
  }

  setupCars() {
    const T = this.track, S = this.save, car = CARS[S.car], diff = DIFFICULTY[this.settings.difficulty];
    const gear = this.gear = this.teams[0].gear;
    const chassis = {
      street: { speed: 0.96, grip: 1.04, steer: 1.07 },
      speedway: { speed: 1.06, grip: 0.96, steer: 0.96 },
      works: { speed: 1.025, grip: 1.025, steer: 1 },
    }[gear.chassis] ?? { speed: 1, grip: 1, steer: 1 };
    this.stats = {
      vmax: (car.vmax + S.engine * 0.8) * chassis.speed * (gear.aero === "downforce" ? 0.96 : gear.aero === "lowdrag" ? 1.04 : 1),
      grip: car.grip * (1 + S.tyres * 0.012) * chassis.grip * (gear.aero === "downforce" ? 1.05 : gear.aero === "lowdrag" ? 0.96 : 1),
      steer: chassis.steer,
      ersSeconds: 7 * (1 + S.ers * 0.12) * (gear.battery ? 1.25 : 1),
      crewBonus: S.crew * 0.12,
    };
    const assist = this.settings.assist;
    this.playerProfile = T.speedProfile(this.stats.grip * (assist ? 1.04 : 1) * 0.97 * (this.wet ? 0.86 : 1), this.stats.vmax);
    const tt = this.mode === 'timetrial';
    const playerSlot = tt ? 0 : { rookie: 3, pro: 4, champion: 5 }[this.settings.difficulty];
    this.startedLast = playerSlot === 5;
    // AI pace values; fastest starts at the front
    const ai = DRIVERS.slice(0, 5).map((d, k) => {
      const bonus = DRIVER_STYLES[d.code]?.paceBonus;
      // Hamilton is always quicker than the rest, but never faster than a perfect lap.
      const pace = bonus ? Math.min(1, diff.pace + bonus + Math.random() * 0.01) : diff.pace * (0.975 + Math.random() * 0.05);
      return { driver: d, team: this.teams[k + 1], pace };
    })
      .sort((a, b) => b.pace - a.pace);
    this.cars = [];
    let aiIdx = 0;
    for (let slot = 0; slot < (tt ? 1 : 6); slot++) {
      const isPlayer = slot === playerSlot;
      const info = isPlayer ? { driver: { name: 'You', code: 'YOU' }, team: this.teams[0] } : ai[aiIdx++];
      const { s, lat } = T.gridSlot(slot);
      const p = T.point(s, lat);
      const compound = this.wet ? (isPlayer || Math.random() < 0.7 ? 'inter' : 'wet') : isPlayer ? 'medium' : (Math.random() < 0.5 ? 'medium' : 'soft');
      const mesh = buildCar(info.team, { compound, shadows: true });
      this.scene.add(mesh);
      const c = {
        id: this.cars.length, isPlayer, mesh, team: info.team, driver: info.driver, box: this.teams.indexOf(info.team),
        x: p.x, z: p.z, yaw: T.heading(s), v: 0, s, lat, hint: T.idx(s), laps: -1, progress: s - T.length,
        steer: 0, steerIn: 0, compound, wear: 0, ers: 1, damage: 0, slide: 0, boost: false,
        pit: { state: null, done: false, timer: 0, plannedLap: 0 }, finished: false, finishTime: 0,
        lapStart: 0, lastLap: 0, bestLap: 0, cp: [],
        tow: 0, drs: false, drsArmed: false, drsZone: -1, drsReady: false,
      };
      if (!isPlayer) {
        c.pace = info.pace;
        // each driver has their own style (line, braking, racecraft), see DRIVER_STYLES
        const st = c.style = DRIVER_STYLES[info.driver.code] || DRIVER_STYLES.RUS;
        c.prof = T.speedProfile(info.pace, diff.vmax * (0.99 + (info.pace - diff.pace) * 0.5), 1, st.brake);
        c.personality = { risk: st.risk, defence: st.defence, tyreCare: st.tyreCare, consistency: st.consistency };
        c.ph1 = Math.random() * 6.28; c.ph2 = Math.random() * 6.28;
        c.mistakeT = 0; c.mistakeDir = 0; c.wasCorner = false; c.freshT = 0; c.dive = false;
        c.laneOff = 0; c.passTarget = null; c.passTime = 0; c.overtakeT = 0; c.react = 0.15 + Math.random() * 0.35; c.vmax = diff.vmax;
        c.launchLat = lat; c.launchDistance = 0;
        c.pit.plannedLap = Math.max(0, Math.min(this.totalLaps - 2, compound === 'soft' ? 0 : Math.floor(this.totalLaps / 2)));
      }
      mesh.position.set(c.x, 0, c.z); mesh.rotation.y = c.yaw;
      this.cars.push(c);
    }
    this.player = this.cars.find((c) => c.isPlayer);
    // time trial ghost: your best lap on this circuit, replayed as a see-through car
    if (tt) {
      this.save.ghosts ||= {};
      this.ghost = this.save.ghosts[this.circuit.id] || null;
      this.startingGhostTime = this.ghost?.time;
      this.player.pit.done = true; // no pit stop needed in a time trial
      this.rec = [];
      const gm = this.ghostMesh = buildCar(this.teams[0], { compound: 'soft', shadows: false });
      gm.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.32; o.material.depthWrite = false; o.castShadow = false; } });
      gm.visible = false; this.scene.add(gm);
    }
  }

  bindInput() {
    const map = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', ' ': 'ers', shift: 'ers' };
    this.onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (this.hud.modalOpen && !this.paused && k !== 'escape') return; // typing an answer
      if (map[k]) { this.keys[map[k]] = true; e.preventDefault(); }
      if (k === 'c') this.cycleCamera();
      if (k === 'm') { this.audio.setMuted(!this.audio.muted); this.hud.message(this.audio.muted ? 'Sound off' : 'Sound on', 1.2); }
      if (k === 'r' && this.state === 'racing' && !this.player.pit.state) this.resetToTrack();
      if (k === 'escape' || k === 'p') { e.preventDefault(); this.togglePause(); }
    };
    this.onKeyUp = (e) => { const k = map[e.key.toLowerCase()]; if (k) this.keys[k] = false; };
    this.onBlur = () => { this.keys = {}; if (!this.paused && !this.hud.modalOpen && this.state !== 'finished') this.togglePause(); };
    addEventListener('keydown', this.onKeyDown);
    addEventListener('keyup', this.onKeyUp);
    addEventListener('blur', this.onBlur);
  }

  cycleCamera() {
    const order = ['chase', 'tcam', 'cockpit', 'far'];
    this.camMode = order[(order.indexOf(this.camMode) + 1) % order.length];
    this.hud.message({ chase: 'Chase camera', tcam: 'T-cam', cockpit: 'Cockpit camera', far: 'Wide chase camera' }[this.camMode], 1.2);
  }

  togglePause() {
    if (this.state === 'finished' || this.player.pit.state === 'stopped' && this.hud.modalOpen && !this.paused) return;
    this.paused = !this.paused;
    if (this.paused) {
      this.hud.modal(`<div class="tag">PAUSED</div><h2>Take a breather</h2>
        <div class="controls-list">↑ / W accelerate · ↓ / S brake (hold to reverse) · ← → / A D steer<br>Space ERS boost · C camera · R back to track · M sound · Esc pause</div>
        <div class="row center"><button data-act="resume">RESUME</button><button class="ghost" data-act="restart">RESTART</button><button class="ghost" data-act="quit">QUIT TO GARAGE</button></div>`, {
        resume: () => this.togglePause(), restart: () => this.onQuit('restart'), quit: () => this.onQuit('menu'),
      });
    } else { this.hud.closeModal(); this.clock.getDelta(); }
  }

  resetToTrack() {
    if (this.mode === 'timetrial' && this.player.laps >= 0) this.invalidTrialLap = true;
    const p = this.player, T = this.track;
    const lat = clamp(p.lat, -T.halfW + 1.5, T.halfW - 1.5);
    const pt = T.point(p.s, lat);
    p.x = pt.x; p.z = pt.z; p.yaw = T.heading(p.s); p.v = 0;
    this.hud.message('Back on track', 1.2);
  }

  // ---------- main loop ----------
  loop() {
    if (this.disposed) return;
    requestAnimationFrame(this.loop);
    let frameDt = Math.min(this.clock.getDelta(), 0.05);
    if (this.settings.ff > 0) { // testing: fast-forward the simulation without drawing
      this.settings.ff -= 2; frameDt = 0;
      if (!(this.hud.modalOpen && this.player.pit.state === 'stopped')) for (let k = 0; k < 240; k++) { this.time += 1 / 120; this.step(1 / 120); }
      this.updateVisuals(1 / 60, true);
      return;
    }
    this.time += frameDt;
    const running = !this.paused && !(this.hud.modalOpen && this.player.pit.state === 'stopped');
    if (running) {
      const steps = Math.ceil(frameDt / (1 / 120));
      const dt = frameDt / steps;
      for (let k = 0; k < steps; k++) this.step(dt);
    }
    this.updateVisuals(frameDt, running);
    this.render();
  }

  step(dt) {
    this.stateT += dt;
    if (this.state === 'grid' && this.stateT > 2) { this.state = 'lights'; this.stateT = 0; }
    if (this.state === 'lights') {
      const lit = Math.min(5, Math.floor(this.stateT / 0.9) + 1);
      if (lit !== this.litCount) { this.litCount = lit; this.audio.beep(520, 0.12); }
      this.lightsOutAt ??= 4.6 + 0.4 + Math.random() * 1.2;
      if (this.stateT > this.lightsOutAt) {
        this.state = 'racing'; this.stateT = 0; this.litCount = 0; this.raceTime = 0;
        this.audio.beep(1040, 0.35); this.hud.message("IT'S LIGHTS OUT AND AWAY WE GO!", 2.5);
      }
    }
    if (this.state === 'racing' || this.state === 'finished') this.raceTime += dt;
    // Keep the player's finish time and position fixed while rivals complete their laps.
    if (this.state !== 'finished') this.stepPlayer(this.player, dt);
    for (const c of this.cars) if (!c.isPlayer) this.stepAI(c, dt);
    if (this.mode === 'timetrial' && this.state === 'racing') this.recordGhost();
    if (this.state !== 'finished') this.collisions();
    this.aiContacts();
    this.updateProgress();
  }

  // ---------- player physics ----------
  surface(p) {
    const T = this.track, hw = T.halfW, P = T.pit, sl = p.lat * P.side, al = Math.abs(p.lat), i = p.hint;
    const pitOff = T.pitOffset(p.s);
    if (al <= hw + 0.15) return { grip: 1, drag: 0, kerb: false, name: 'road' };
    if (pitOff > 0 && sl > hw - 0.5 && sl < pitOff + P.laneHalf + 0.6) return { grip: 1, drag: 0, kerb: false, name: 'pit' };
    const corner = T.cornerness[i];
    if (al < hw + 1.25 && corner > 1 / 260) return { grip: this.gear.suspension ? 0.99 : 0.96, drag: this.gear.suspension ? 0.2 : 0.6, kerb: true, name: 'kerb' };
    const style = this.circuit.runoffStyle;
    if (corner > 1 / 200 && style === 'gravel') return { grip: 0.45, drag: 10, kerb: false, name: 'gravel' };
    if (corner > 1 / 200 && style === 'tarmac') return { grip: 0.85, drag: 1.2, kerb: false, name: 'runoff' };
    return { grip: 0.55, drag: 4.5, kerb: false, name: 'grass' };
  }

  stepPlayer(p, dt) {
    const T = this.track, S = this.stats, k = this.keys, assist = this.settings.assist;
    const held = this.state === 'grid' || this.state === 'lights' || p.pit.state === 'stopped';
    let throttle = k.up ? 1 : 0, brake = k.down ? 1 : 0, steerIn = (k.right ? 1 : 0) - (k.left ? 1 : 0), ers = !!k.ers;
    if (this.settings.autopilot || this.state === 'finished') ({ throttle, brake, steerIn, ers } = this.autopilot(p));
    p.throttleIn = throttle;
    if (held) { throttle = 0; brake = 0; ers = false; }

    const rate = steerIn === 0 ? 7 : 4.2;
    p.steerIn += clamp(steerIn - p.steerIn, -rate * dt, rate * dt);
    const punctured = p.wear >= 1;
    if (punctured) ers = false;
    const v = p.v, av = Math.abs(v);
    const surf = p.surf = this.surface(p);
    const tyre = TYRES[p.compound];
    const grip = S.grip * tyreGrip(p.compound, this.wet) * (punctured ? 0.4 : 1 - 0.28 * p.wear) * (1 - p.damage / 400) * surf.grip * (assist ? 1.04 : 1);

    // braking assist: brake for corners automatically if going too fast
    let autoBrake = 0;
    p.inPit = T.inPitZone(p.s, p.lat);
    if (assist && !brake && v > 8 && !p.inPit && surf.name !== 'pit') {
      const target = T.profileAt(p.s + 3, this.playerProfile);
      if (v > target * 1.02) { autoBrake = clamp((v - target) / 5, 0.25, 1); throttle = 0; }
    }
    let totalBrake = Math.max(brake, autoBrake);
    if (this.gear.brakes) {
      p.brakePressure = Math.min(totalBrake, (p.brakePressure ?? 0) + dt * 7);
      totalBrake = p.brakePressure;
    }

    // ERS boost (also opens the DRS flap visually)
    let power = 1; p.boost = false;
    if (ers && p.ers > 0 && throttle > 0 && v > 10) { power = 1.2; p.ers = Math.max(0, p.ers - dt / S.ersSeconds); p.boost = true; }
    else if (!held) p.ers = Math.min(1, p.ers + dt * (totalBrake ? 0.16 : 0.02));

    const aero = held ? 0 : this.aero(p, dt);
    if (aero && throttle) power *= 1 + aero * 2;
    const vmax = S.vmax * (1 - p.damage / 500) * (1 + aero);
    if (brake && !throttle && v <= 0.3) p.v = Math.max(-7, v - 5 * dt);          // reverse
    else if (v < -0.1) p.v = Math.min(0, v + (throttle ? 12 : 4) * dt);           // stop reversing
    else {
      let acc = throttle ? engineAccel(Math.max(v, 0), vmax, power) : -(0.0013 * v * v + 0.15 + 1.4);
      if (totalBrake && v > 0.3) acc -= (20 + 0.0035 * v * v) * Math.min(1.1, grip) * totalBrake;
      p.v = Math.max(0, v + acc * dt);
    }
    if (surf.drag && p.v > 0) p.v = Math.max(0, p.v - surf.drag * Math.min(1, av / 15) * dt);
    if (!held && Math.abs(p.v) > 0.5) p.v -= 9.81 * 0.7 * T.slopeAt(p.x, p.z, Math.sin(p.yaw), Math.cos(p.yaw)) * dt; // gravity on slopes
    const limpSpeed = 100 / 3.6;
    if (punctured) p.v = Math.min(p.v, Math.max(limpSpeed, v - 12 * dt));
    if (p.inPit && p.v > T.pit.speedLimit) p.v = Math.max(T.pit.speedLimit, p.v - 28 * dt);
    if (held) p.v = 0;

    // steering
    const maxSteer = 0.38 * S.steer / (1 + av / 25);
    let yawRate = -(p.v * Math.tan(p.steerIn * maxSteer)) / WHEELBASE;
    const latMax = grip * (16 + 0.0045 * v * v), maxYaw = latMax / Math.max(av, 1);
    p.slide = 0;
    if (Math.abs(yawRate) > maxYaw) {
      p.slide = Math.min(1, (Math.abs(yawRate) - maxYaw) / maxYaw);
      p.v -= Math.sign(p.v) * p.slide * 7 * dt;
      yawRate = Math.sign(yawRate) * maxYaw * (1 + 0.08 * p.slide);
    }
    p.steer = p.steerIn * maxSteer;
    p.yaw += yawRate * dt;
    const previousWear = p.wear;
    p.wear = Math.min(1, p.wear + Math.abs(p.v) * dt / (this.totalLaps * T.length) * 0.85 * tyreWear(p.compound, this.wet) * (this.gear.tyres ? 0.88 : 1) * (1 + p.slide * 2));
    if (this.state === 'racing' && previousWear < 1 && p.wear >= 1) {
      this.audio.beep(200, 0.35);
      this.hud.message('PUNCTURE · Slow down and head to the pits', 4);
    } else if (this.state === 'racing' && previousWear < CRITICAL_TYRE_WEAR && p.wear >= CRITICAL_TYRE_WEAR) {
      this.hud.message('TYRES CRITICAL · Pit this lap', 3);
    }

    const prevLat = p.lat, prevS = p.s;
    p.x += Math.sin(p.yaw) * p.v * dt; p.z += Math.cos(p.yaw) * p.v * dt;
    const pr = T.project(p.x, p.z, p.hint);
    p.hint = pr.i; p.s = pr.s; p.lat = pr.lat;
    this.walls(p, prevLat);
    if (this.mode === 'timetrial' && p.laps >= 0 && Math.abs(p.lat) > T.halfW + 1.5) this.invalidTrialLap = true;
    this.lapCheck(p, prevS);
    this.playerPit(p, dt);
  }

  walls(p, prevLat) {
    const T = this.track, P = T.pit, side = p.lat > 0 ? 1 : 0, sgn = side ? 1 : -1;
    const lim = T.barrier[side][p.hint] - CAR_HALF_W;
    if (Math.abs(p.lat) > lim) this.hitWall(p, sgn * lim);
    if (T.pitWallActive(p.s)) {
      const w = P.wallLat + 0.4 + CAR_HALF_W * 0.9, w2 = P.wallLat - 0.4 - CAR_HALF_W * 0.9;
      const sl = p.lat * P.side, psl = prevLat * P.side;
      if (psl <= P.wallLat && sl > w2) this.hitWall(p, P.side * w2);
      else if (psl > P.wallLat && sl < w) this.hitWall(p, P.side * w);
    }
  }
  hitWall(p, newLat) {
    if (this.state === 'racing') this.hitBarrier = true;
    const T = this.track, th = T.heading(p.s), d = wrapAngle(p.yaw - th);
    const toward = -Math.sin(d) * p.v * Math.sign(newLat - 0 || 1) * (Math.abs(newLat) > Math.abs(p.lat) ? -1 : 1);
    const impact = Math.abs(Math.sin(d) * p.v);
    const pt = T.point(p.s, newLat); p.x = pt.x; p.z = pt.z; p.lat = newLat;
    p.v *= 1 - Math.min(0.75, 0.65 * Math.abs(Math.sin(d)) + 0.04);
    p.yaw = th + d * 0.35 + (p.v < 0 ? 0 : 0);
    if (impact > 2.5 && this.time > (p.hitCooldown || 0)) {
      p.hitCooldown = this.time + 0.6;
      p.damage = Math.min(100, p.damage + Math.min(25, impact * 0.7));
      this.audio.bump(impact / 8); this.shake = Math.min(1, impact / 15);
      if (impact > 8) this.hud.message('Ouch! Barrier hit — damage to the front wing', 1.6);
    }
    void toward;
  }

  autopilot(p) {
    const T = this.track;
    const relNow = T.rel(p.s);
    const wantPit = needsTyres(p) && p.laps >= 0 && this.state === 'racing' && relNow < T.boxS[0] + 3 && relNow > T.pit.from - 300;
    const look = 9 + Math.abs(p.v) * 0.35;
    let lat = T.lineAt(p.s + look);
    if (p.inPit && !wantPit) lat = T.pit.side * T.pitOffset(p.s + look); // stay in the pit lane until it rejoins
    if (p.inPit && !wantPit) lat = T.pit.side * T.pitOffset(p.s + look); // stay in the pit lane until it rejoins
    const off = T.pitOffset(p.s + look);
    if (wantPit && off > 0) lat = T.pit.side * (T.rel(p.s) > T.boxS[0] - 40 ? T.pit.boxLat : off);
    const tp = T.point(p.s + look, lat);
    const want = Math.atan2(tp.x - p.x, tp.z - p.z);
    const err = wrapAngle(want - p.yaw);
    let target = T.profileAt(p.s + 3, this.playerProfile) * (this.state === 'finished' ? 0.6 : 0.97);
    if (wantPit && T.pitOffset(p.s) > 0) {
      const toBox = T.boxS[0] - T.rel(p.s);
      target = Math.min(T.pit.speedLimit - 0.5, toBox > 0 ? Math.sqrt(2 * 6 * toBox) + 0.3 : 0);
    } else if (wantPit && T.rel(p.s + 200) > T.pit.from - 1 && T.rel(p.s) < T.pit.from) target = Math.min(target, 40);
    return { throttle: p.v < target ? 1 : 0, brake: p.v > target + 1 ? 1 : 0, steerIn: clamp(-err * 4, -1, 1), ers: false };
  }

  // ---------- pit stop (player) ----------
  playerPit(p, dt) {
    const T = this.track, P = T.pit, hud = this.hud;
    const boxRel = T.boxS[p.box], rel = T.rel(p.s), sl = p.lat * P.side;
    if (p.inPit && !p.wasInPit) { hud.message(needsTyres(p) ? 'PIT LIMITER ON · Stop in your glowing box' : 'Pit limiter on — 80 km/h', 2.5); }
    p.wasInPit = p.inPit;
    if (p.pit.state === 'stopped') {
      if (!hud.modalOpen) {
        p.pit.timer -= dt;
        this.scenery.crews[p.box]?.setWorking(true);
        if (p.pit.timer <= 0) {
          p.pit.state = null; p.pit.done = true; p.damage = 0; p.wear = 0; p.ers = Math.max(p.ers, 0.6);
          this.scenery.crews[p.box]?.setWorking(false);
          this.audio.beep(1200, 0.25);
          hud.message(`GO GO GO! Stop time ${p.pit.stopTime.toFixed(1)} s`, 2.2);
        }
      }
      return;
    }
    if (needsTyres(p) && p.inPit && Math.abs(rel - boxRel) < 4.5 && Math.abs(sl - P.boxLat) < 3.2 && p.v < 11 && this.state === 'racing') {
      // stop in the box
      p.pit.state = 'stopped'; p.v = 0;
      const pt = T.point(boxRel, P.side * P.boxLat); p.x = pt.x; p.z = pt.z; p.yaw = T.heading(boxRel); p.lat = P.side * P.boxLat; p.s = T.wrapS(boxRel);
      this.openPitStop(p);
    } else if (needsTyres(p) && p.inPit && rel > boxRel + 7 && rel < P.to && this.state === 'racing' && !p.missedMsg) {
      p.missedMsg = true; hud.message('You drove past your box! Hold ↓ to reverse back to it', 3);
    }
    if (rel < boxRel) p.missedMsg = false;
    if (this.gear.radio && this.state === 'racing' && needsTyres(p) && rel > P.from - 70 && rel < P.from && this.lastRadioLap !== p.laps) {
      this.lastRadioLap = p.laps;
      hud.message('PIT WALL · Entry ahead. Stay right.', 2.5);
      this.audio.beep(920, 0.13);
    }
  }

  openPitStop(p) {
    const hud = this.hud, q = makeQuestion();
    let wrong = 0, compound = 'medium';
    this.keys = {};
    this.audio.beep(700, 0.2);
    const finish = (correct) => {
      const base = 2.1 + Math.random() * 0.5 - this.stats.crewBonus;
      p.pit.stopTime = Math.max(1.45, Math.max(1.8, base + wrong * 1.5 + (correct ? 0 : 2)) - (this.gear.guns && correct && wrong === 0 ? 0.35 : 0));
      p.pit.timer = p.pit.stopTime;
      if (this.wet && (compound === 'inter' || compound === 'wet')) this.fittedRainTyres = true;
      p.compound = compound; setTyreCompound(p.mesh, compound);
      this.questions.asked++;
      if (correct && wrong === 0) { this.questions.correct++; this.save.correct++; this.save.points += 50; this.onSave?.(); }
      if (p.pit.stopTime < 2.5) this.perfectStop = true;
      hud.closeModal();
      this.clock.getDelta();
    };
    const askQuestion = () => {
      hud.modal(`<div class="tag">PIT STOP · ${TYRES[compound].name.toUpperCase()} TYRES ON THE WAY</div>
        <h2>The crew needs your answer!</h2><p class="topic">${q.topic}</p><p class="question">${q.text}</p>
        <form class="answer-form"><input id="pitAnswer" inputmode="decimal" autocomplete="off" placeholder="Type your answer" required><button>FIT THE TYRES</button></form>
        <p class="feedback" id="pitFeedback">Right first time = fastest stop and +50 points.</p>`, {});
      const input = this.container.querySelector('#pitAnswer'), fb = this.container.querySelector('#pitFeedback');
      setTimeout(() => input?.focus(), 60);
      if (this.settings.autopilot) setTimeout(() => { input.value = q.answer; input.form.requestSubmit(); }, 400);
      input.form.onsubmit = (e) => {
        e.preventDefault();
        if (checkAnswer(q, input.value)) {
          fb.innerHTML = `<b class="good">Correct! ${wrong === 0 ? '+50 points · ' : ''}Wheels going on…</b>`;
          this.audio.beep(1320, 0.2);
          setTimeout(() => finish(true), 700);
        } else {
          wrong++;
          this.audio.beep(220, 0.25);
          if (wrong >= 3) {
            fb.innerHTML = `<b class="bad">The answer was ${q.answer}.</b> ${q.explain}<br><button type="button" id="pitContinue">CONTINUE</button>`;
            this.container.querySelector('#pitContinue').onclick = () => finish(false);
          } else fb.innerHTML = `<b class="bad">Not quite — try again!</b> ${wrong === 2 ? 'Hint: ' + q.explain.split('=')[0] : 'Each wrong answer adds time to your stop.'}`;
          input.select();
        }
      };
    };
    const wearPct = Math.round((1 - p.wear) * 100);
    hud.modal(`<div class="tag">BOX, BOX! · TYRES ${wearPct}% · DAMAGE ${Math.round(p.damage)}%</div><h2>Choose your tyres</h2>
      <div class="tyre-pick">
        ${Object.entries(TYRES).map(([key, t]) => `<button class="tyre ${(['inter', 'wet'].includes(key)) === this.wet ? 'suit' : 'unsuit'}" data-act="${key}"><i style="border-color:${t.colour}">${t.name[0]}</i><b>${t.name}</b><small>${{ soft: 'Most grip, wears fastest', medium: 'All-rounder', hard: 'Less grip, lasts longest', inter: 'For a wet track', wet: 'For heavy rain' }[key]}</small></button>`).join('')}
      </div><p class="small">${this.wet ? '🌧 The track is wet: slick tyres will slide everywhere!' : '☀️ The track is dry: wet-weather tyres would overheat.'}</p>`, Object.fromEntries(Object.keys(TYRES).map((key) => [key, () => { compound = key; askQuestion(); }])));
    if (this.settings.autopilot) setTimeout(() => this.container.querySelector(`[data-act="${this.wet ? 'inter' : 'soft'}"]`)?.click(), 300);
  }

  // ---------- AI ----------
  stepAI(c, dt) {
    const T = this.track, P = T.pit;
    if (this.state === 'grid' || this.state === 'lights') return;
    if (this.raceTime < c.react) return;
    const rel = T.rel(c.s);
    let target = T.profileAt(c.s + 4, c.prof);
    const temperament = c.personality, st = c.style;
    // pace varies a little through the lap, and differently every lap
    target *= 1 + Math.sin(c.s / 115 + c.id * 2.3 + c.laps * 1.9) * temperament.consistency;
    // tyres: compound grip and wear matter most in corners (cf = 0 on straights, 1 in slow corners)
    const cf = clamp((c.vmax - target) / c.vmax * 2.5, 0, 1);
    const gripMul = Math.sqrt(tyreGrip(c.compound, this.wet)) * (1 - c.wear * 0.24) * (c.freshT > 0 ? 1.012 : 1);
    target *= 1 + (gripMul - 1) * cf;
    target *= 1 - c.wear * 0.03;
    c.freshT = Math.max(0, c.freshT - dt);
    // slipstream and DRS raise top speed on the straights
    const aero = this.aero(c, dt);
    if (cf < 0.15) target *= 1 + aero;
    // occasional mistakes: running wide at a corner (more likely for wild drivers and on worn tyres)
    const inCorner = T.cornerness[T.idx(c.s + 15)] > 1 / 200;
    if (inCorner && !c.wasCorner && !c.pit.state && c.launchDistance > 200 && this.state === 'racing'
      && Math.random() < 0.02 * st.mistakes * temperament.risk + c.wear * 0.05) {
      c.mistakeT = 1.4; c.mistakeDir = -(T.cornerAhead(c.s, 60)?.sign || 1);
    }
    c.wasCorner = inCorner;
    if (c.mistakeT > 0) { c.mistakeT -= dt; target *= 1 - 0.045 * Math.sin(Math.PI * clamp(1 - c.mistakeT / 1.4, 0, 1)); }
    const own = (s) => this.ownLine(c, s);
    let laneTarget = own(c.s + 10) + c.laneOff;
    let latRate = 3.5 * Math.min(1, c.v / 18 + 0.2);

    // pit stop plan
    const pit = c.pit;
    const tyreLimit = c.compound === 'soft' ? 0.43 : c.compound === 'medium' ? 0.56 : 0.68;
    const needsStop = c.laps >= pit.plannedLap || c.wear > tyreLimit * temperament.tyreCare;
    if (!pit.done && !pit.state && c.laps >= 0 && needsStop && rel > P.from - 3 && rel < P.from + 20) pit.state = 'in';
    if (pit.state) {
      const boxRel = T.boxS[c.box];
      latRate = 12;
      laneTarget = P.side * T.pitOffset(c.s);
      target = Math.min(target, P.speedLimit - 0.6);
      if (pit.state === 'in') {
        if (rel > boxRel - 35) laneTarget = P.side * P.boxLat;
        const toBox = boxRel - rel;
        target = Math.min(target, Math.sqrt(2 * 6 * Math.max(0, toBox)) + 0.2);
        if (toBox < 0.6) {
          pit.state = 'stopped'; pit.timer = 2.2 + Math.random() * 1.3; c.v = 0;
          this.scenery.crews[c.box]?.setWorking(true);
        }
      } else if (pit.state === 'stopped') {
        laneTarget = P.side * P.boxLat; target = 0; c.v = 0;
        pit.timer -= dt;
        if (pit.timer <= 0) {
          pit.state = 'out'; c.freshT = 60; c.compound = this.wet ? 'inter' : this.totalLaps - c.laps <= 2 ? 'soft' : temperament.tyreCare > 1 ? 'hard' : 'medium'; c.wear = 0; setTyreCompound(c.mesh, c.compound);
          this.scenery.crews[c.box]?.setWorking(false);
        }
      } else if (pit.state === 'out') {
        if (rel > boxRel + 25) laneTarget = P.side * T.pitOffset(c.s);
        if (rel > P.to - 2) { pit.state = null; pit.done = true; }
      }
    } else {
      // Judge nearby traffic before committing to one move. A committed pass stays
      // in its lane until the target is behind, avoiding side-to-side weaving.
      c.overtakeT = Math.max(0, c.overtakeT - dt);
      const nearestAhead = this.cars.filter(o => o !== c && !o.pit.state && !o.finished)
        .map(o => ({ o, gap: o.progress - c.progress }))
        .filter(x => x.gap > 0 && x.gap < 45).sort((a, b) => a.gap - b.gap)[0];
      const passing = this.cars.find(o => o.id === c.passTarget);
      if (c.passTarget !== null) c.passTime += dt;
      if (c.passTarget !== null && (!passing || passing.pit.state || passing.finished || c.progress > passing.progress + 7 || c.passTime > 9)) {
        c.passTarget = null; c.overtakeT = 1.5; c.dive = false;
      }
      // with no move on, ease back onto this driver's OWN line (not one shared line)
      if (c.passTarget === null && c.overtakeT <= 0) c.laneOff *= Math.max(0, 1 - dt * 0.8);
      const corner = T.cornerAhead(c.s, 100);
      const risk = temperament.risk + (c.freshT > 0 ? 0.15 : 0);
      if (nearestAhead) {
        const { o, gap } = nearestAhead;
        const sameLane = Math.abs(o.lat - (own(c.s) + c.laneOff)) < 2.5;
        const cornerSoon = T.profileAt(c.s + 38, c.prof) < c.v * 0.82;
        const limit = T.halfW - 1.4;
        const free = (lat) => Math.abs(lat) < limit && !this.cars.some(other => other !== c && other !== o && Math.abs(other.progress - c.progress) < 12 && Math.abs(other.lat - lat) < 2.5);
        if (sameLane && c.passTarget === null && c.launchDistance > 65 && gap < 27 && c.v >= o.v - 1) {
          if (!cornerSoon) {
            // on a straight: pull out of the slipstream to whichever side is nearer our line
            const choices = [o.lat - 3.4, o.lat + 3.4].filter(free);
            if (choices.length && gap > 6 + (1 - risk) * 8) {
              const choice = choices.sort((a, b) => Math.abs(a - own(c.s)) - Math.abs(b - own(c.s)))[0];
              c.laneOff = choice - own(c.s); c.passTarget = o.id; c.passTime = 0;
            }
          } else if (corner && risk > 0.6 && gap < 16 && gap > 4) {
            // braver drivers dive down the inside into the corner
            const lat = o.lat + corner.sign * 3.4;
            if (free(lat)) { c.laneOff = lat - own(c.s); c.passTarget = o.id; c.passTime = 0; c.dive = true; }
          }
        }
        // follow a slower car smoothly: match its speed by about 9 m back, only braking hard if very close
        if (sameLane && c.passTarget === null) target = Math.min(target, gap > 4 ? Math.max(o.v * 0.88, o.v + (gap - 9) * 0.6) : o.v - 2);
      }
      // a committed dive brakes a touch later to get alongside
      if (c.dive && c.passTarget !== null && corner && corner.dist < 70) target *= 1.03;
      if (c.passTarget === null && c.launchDistance > 100) {
        const attacker = this.cars.find(o => o !== c && !o.pit.state && o.progress < c.progress && c.progress - o.progress < 22 && (o.v > c.v + 2 || o.drs || o.tow > 0.5));
        if (attacker) {
          let want = (attacker.lat > c.lat ? 1 : -1) * temperament.defence;
          // good defenders cover the inside before a corner
          if (corner && corner.dist < 90 && temperament.defence > 0.7) want = corner.sign * (T.halfW - 2.2) - own(c.s);
          c.laneOff += clamp(want - c.laneOff, -dt * 0.7, dt * 0.7);
        }
      }
      laneTarget = own(c.s + 10) + c.laneOff;
      if (c.mistakeT > 0) laneTarget += c.mistakeDir * 2.4 * Math.min(1, c.mistakeT / 0.7);
      // racing room: never steer into a car that is alongside, so two cars can go side by side.
      // Which side each car is on is decided once and remembered, so they don't twitch left-right.
      // Distances use the cars' real positions: in corners, distance along the middle of the track can be
      // very different from how far apart the cars really are.
      c.sides ||= {};
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      for (const o of this.cars) {
        const ox = o.x - c.x, oz = o.z - c.z, dp = ox * fx + oz * fz;
        if (o === c || o.pit.state || Math.abs(dp) > 7 || Math.abs(ox * -fz + oz * fx) > 8) { delete c.sides[o.id]; continue; }
        if (Math.abs(dp) > 5.5) continue;
        let side = c.sides[o.id];
        if (!side) {
          if (Math.abs(c.lat - o.lat) < 1.2 && Math.abs(dp) > 3) continue; // nose to tail: the speed rule below handles it
          side = c.sides[o.id] = Math.sign(c.lat - o.lat) || (c.id < o.id ? 1 : -1);
        }
        if ((laneTarget - o.lat) * side < 2.6) laneTarget = o.lat + side * 2.6;
      }
      laneTarget = clamp(laneTarget, -T.halfW + 1.1, T.halfW - 1.1);
    }
    // never drive into a car ahead that overlaps us sideways (any car, even mid-overtake):
    // hold about 6.5 m back until there is room to go past
    let avoiding = false;
    if (!pit.state) {
      // Speeds here are real (world) speeds. AI speed is measured along the middle of the track, so in a
      // corner a car on the outside really goes faster than one on the inside at the same number.
      const realF = (car) => car.isPlayer ? 1 : clamp(1 - T.k[T.idx(car.s)] * car.lat, 0.5, 1.5);
      const fC = realF(c), fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      for (const o of this.cars) {
        // Only hold back for a car that is ahead in the race. In a hairpin two cars can each look
        // "in front" of the other, and if both waited neither would move.
        if (o === c || o.pit.state || o.finished || o.progress <= c.progress) continue;
        const ox = o.x - c.x, oz = o.z - c.z;
        const gap = ox * fx + oz * fz, side = ox * -fz + oz * fx; // real distance ahead / to the side
        if (gap > 0 && gap < 30 && Math.abs(side) < 2.5) {
          const ov = o.v * realF(o) * Math.cos(o.yaw - c.yaw); // its real speed in our direction
          // close in no faster than we can comfortably brake (12 m/s²) before reaching 7 m behind it
          const allowed = gap > 7 ? ov + Math.sqrt(2 * 12 * (gap - 7)) : ov - 1.5;
          const t2 = Math.max(0, allowed / fC);
          if (t2 < target) { target = t2; avoiding = true; }
        }
      }
    }
    // longitudinal
    if (c.v < target) c.v = Math.min(target, c.v + Math.max(1, engineAccel(c.v, c.vmax * (1 + aero), 1 + aero * 2)) * dt);
    // when about to run into someone, brake as hard as an F1 car can (whatever this driver's style)
    else c.v = Math.max(target, c.v - Math.max((20 + 0.0035 * c.v * c.v) * c.pace * st.brake, avoiding ? 34 : 0) * dt);
    // contact with the player: lose a little speed and get pushed aside smoothly, not in one jolt
    if (c.bump > 0) { const dv = Math.min(c.bump, dt * (c.bump > 2 ? 26 : 8)); c.v = Math.max(0, c.v - dv); c.bump -= dv; }
    if (c.nudge) { const dl = clamp(c.nudge, -dt * 3, dt * 3); c.lat = clamp(c.lat + dl, -T.halfW + 0.9, T.halfW - 0.9); c.nudge -= dl; }
    if (pit.state === 'stopped') c.v = 0;
    if (!pit.state && c.launchDistance < 120) {
      const blend = Math.max(0, 1 - c.launchDistance / 120);
      laneTarget = laneTarget * (1 - blend) + c.launchLat * blend;
      latRate = Math.min(latRate, 1.4 + c.launchDistance / 100);
    }
    if (pit.state) { c.lat += clamp(laneTarget - c.lat, -latRate * dt, latRate * dt); c.vlat = 0; }
    else {
      // smooth sideways movement: ease in and out of lane changes instead of starting and stopping instantly
      const want = clamp((laneTarget - c.lat) * 2.2, -latRate, latRate);
      c.vlat = (c.vlat || 0) + clamp(want - (c.vlat || 0), -7 * dt, 7 * dt);
      c.lat += c.vlat * dt;
      const lim = T.halfW - 0.9;
      if (Math.abs(c.lat) > lim) { c.lat = Math.sign(c.lat) * lim; c.vlat = 0; }
    }

    const prevS = c.s;
    c.s = T.wrapS(c.s + c.v * dt);
    c.launchDistance += Math.max(0, c.v) * dt;
    c.wear = Math.min(1, c.wear + c.v * dt / (this.totalLaps * T.length) * 0.85 * tyreWear(c.compound, this.wet) / temperament.tyreCare);
    const pt = T.point(c.s, c.lat);
    const dx = pt.x - c.x, dz = pt.z - c.z;
    if (dx * dx + dz * dz > 1e-6) {
      const want = Math.atan2(dx, dz), dy = wrapAngle(want - c.yaw);
      c.yaw += dy * Math.min(1, dt * 12);
      c.steer = clamp(-dy * 0.8 / Math.max(dt, 1e-3) * WHEELBASE / Math.max(c.v, 4) * 0.08, -0.3, 0.3);
    }
    c.x = pt.x; c.z = pt.z; c.hint = T.idx(c.s);
    this.lapCheck(c, prevS);
  }

  // ---------- shared ----------
  // This driver's own line at track position s: their style, worn tyres pushing them wider,
  // and a gentle drift that is different every lap.
  ownLine(c, s) {
    const T = this.track, st = c.style, w = T.insideW(s);
    let lat = T.lineAt(s) * st.lineScale + st.inside * w - w * c.wear * 1.6;
    lat += st.wander * (Math.sin(s / 97 + c.ph1 + c.laps * 1.3) * 0.6 + Math.sin(s / 41 + c.ph2 + c.laps * 2.1) * 0.4);
    return clamp(lat, -T.halfW + 1.1, T.halfW - 1.1);
  }

  // Slipstream (tow) and DRS for any car. Returns the top-speed bonus (e.g. 0.04 = +4%).
  aero(c, dt) {
    const T = this.track;
    let ahead = null, best = Infinity;
    for (const o of this.cars) {
      if (o === c || o.pit.state) continue;
      let gap = o.progress - c.progress;
      if (gap < -T.length / 2) gap += T.length;
      if (gap > 0 && gap < best) { best = gap; ahead = o; }
    }
    const racing = this.state === 'racing' && !c.pit.state && !c.finished;
    // tow: close behind and roughly in line with the car ahead, at speed
    const towTarget = racing && ahead && best < 45 && Math.abs(ahead.lat - c.lat) < 2.6 && c.v > 35 ? 1 - best / 45 : 0;
    c.tow += (towTarget - c.tow) * Math.min(1, dt * 3);
    // DRS: allowed once the race has settled (races are short, so not the real "from lap 3" rule),
    // if within 1 second of the car ahead when entering a DRS zone
    const within1s = racing && ahead && best / Math.max(c.v, 10) <= 1.0;
    c.drsReady = racing && this.raceTime > 25 && !!within1s;
    const zone = T.drsZoneAt(c.s);
    if (zone !== c.drsZone) {
      c.drsArmed = zone >= 0 && c.drsReady;
      c.drsZone = zone;
      if (c.isPlayer && c.drsArmed) { this.hud.message('DRS OPEN', 1.2); this.audio.beep(880, 0.08); }
    }
    c.drs = racing && c.drsArmed && zone >= 0;
    return c.tow * 0.025 + (c.drs ? 0.035 : 0);
  }

  // ---------- time trial ghost ----------
  recordGhost() {
    const p = this.player, t = this.raceTime - p.lapStart;
    if (t >= this.rec.length * 0.1) this.rec.push([+p.x.toFixed(2), +p.z.toFixed(2), +p.yaw.toFixed(3), +this.lapS(p.s, t).toFixed(1)]);
  }
  // distance from the start line; negative only for the bit of the grid just behind the line, early in a lap
  lapS(s, t) { const L = this.track.length; return s > L * 0.8 && t < 15 ? s - L : s; }
  ghostAt(t) {
    const g = this.ghost.pts, f = t / 0.1, i = Math.floor(f);
    if (i < 0 || i >= g.length - 1) return null;
    const a = g[i], b = g[i + 1], k = f - i;
    return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, yaw: a[2] + wrapAngle(b[2] - a[2]) * k };
  }
  // + = slower than the ghost at this point of the lap
  ghostDelta() {
    const p = this.player, g = this.ghost?.pts; if (!g || p.laps < 1) return null;
    const s = this.lapS(p.s, this.raceTime - p.lapStart); let lo = 0, hi = g.length - 1;
    if (s <= g[0][3] || s >= g[hi][3]) return null;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (g[m][3] < s) lo = m; else hi = m; }
    const k = (s - g[lo][3]) / Math.max(1e-6, g[hi][3] - g[lo][3]);
    return (this.raceTime - p.lapStart) - (lo + k) * 0.1;
  }

  lapCheck(c, prevS) {
    const L = this.track.length;
    if (prevS > L - 80 && c.s < 80) {
      c.laps++;
      if (c.laps >= 1) {
        const lt = this.raceTime - c.lapStart;
        c.lastLap = lt; c.lapStart = this.raceTime;
        if (!c.bestLap || lt < c.bestLap) c.bestLap = lt;
        if (c.isPlayer) this.hud.lapFlash(lt, c.bestLap === lt);
        if (c.isPlayer && this.mode === 'timetrial') {
          if (this.invalidTrialLap) this.hud.message('LAP INVALID · Track limits or reset', 2.5);
          else if (!this.ghost || lt < this.ghost.time) {
            this.ghost = { time: lt, pts: this.rec };
            this.save.ghosts[this.circuit.id] = this.ghost; this.newRecord = true; this.onSave?.();
            this.hud.message(`NEW RECORD ${fmtLap(lt)} · your ghost is updated`, 2.5);
          }
          this.rec = [];
          this.invalidTrialLap = false;
        }
      }
      if (c.laps >= this.totalLaps && !c.finished && this.state !== 'grid') {
        c.finished = true; c.finishTime = this.raceTime;
        if (c.isPlayer) this.playerFinished();
      } else if (c.isPlayer && c.laps === this.totalLaps - 1) this.hud.message('FINAL LAP!', 2);
    } else if (prevS < 80 && c.s > L - 80) c.laps--;
  }

  // Rival-to-rival contact: if two rivals' cars touch, ease them apart sideways and make the one
  // behind lift off smoothly (no jumps), so they never drive through each other.
  aiContacts() {
    const ai = this.cars.filter((c) => !c.isPlayer && !c.pit.state && !c.finished);
    for (let i = 0; i < ai.length; i++) for (let j = i + 1; j < ai.length; j++) {
      const a = ai[i], b = ai[j];
      const fx = Math.sin(a.yaw), fz = Math.cos(a.yaw), dx = b.x - a.x, dz = b.z - a.z;
      const along = dx * fx + dz * fz, side = dx * -fz + dz * fx;
      if (Math.abs(along) > 5.1 || Math.abs(side) > 2.0) continue;
      if (this.state === 'racing') this.hitCar = true;
      const penA = 5.1 - Math.abs(along), penS = 2.0 - Math.abs(side);
      const sgn = Math.sign(b.lat - a.lat) || Math.sign(side) || 1;
      if (penS < penA) { // side by side: push apart
        a.nudge = (a.nudge || 0) - sgn * penS * 0.5; b.nudge = (b.nudge || 0) + sgn * penS * 0.5;
      } else { // nose to tail: the car behind lifts off to the front car's speed
        const [front, back] = b.progress > a.progress ? [b, a] : [a, b]; // the car further along keeps going
        back.bump = Math.max(back.bump || 0, Math.max(0, back.v - front.v) + 0.8);
        if (Math.abs(side) > 0.6) { a.nudge = (a.nudge || 0) - sgn * 0.15; b.nudge = (b.nudge || 0) + sgn * 0.15; }
      }
    }
  }

  collisions() {
    const p = this.player;
    for (const o of this.cars) {
      if (o === p) continue;
      const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
      const dx = o.x - p.x, dz = o.z - p.z;
      const along = dx * fx + dz * fz, side = dx * -fz + dz * fx;
      if (Math.abs(along) > 5.1 || Math.abs(side) > 1.95) continue;
      if (this.state === 'racing') this.hitCar = true;
      const penA = 5.1 - Math.abs(along), penS = 1.95 - Math.abs(side);
      let impact = 0;
      const ai = !o.pit.state && !o.finished;
      if (penS < penA) { // side by side, rubbing wheels: both cars get nudged apart
        const sgn = Math.sign(side || 1), share = ai ? 0.6 : 1;
        p.x -= -fz * penS * sgn * share; p.z -= fx * penS * sgn * share;
        if (ai) o.nudge = (o.nudge || 0) + penS * 0.4 * (Math.sign(o.lat - p.lat) || sgn);
        impact = Math.abs(p.v - o.v) * 0.3 + 1;
        p.v *= 0.985;
        if (ai) o.bump = Math.max(o.bump || 0, 0.6); // a small lift, eased in by stepAI
      } else if (along > 0) { // we hit the car ahead
        impact = Math.max(0, p.v - o.v);
        p.x -= fx * penA; p.z -= fz * penA;
        if (this.time > (p.contactCooldown || 0)) {
          p.contactCooldown = this.time + 0.45;
          p.v = Math.max(0, p.v - Math.min(7, impact * 0.35));
          if (ai) o.v += Math.min(1.5, impact * 0.06);
        }
      } else { // a rival hit us from behind: push us forward, and the rival eases off (no jump backwards)
        impact = Math.max(0, o.v - p.v);
        p.x += fx * penA; p.z += fz * penA; // we get shoved forward
        // the rival brakes hard (but smoothly, in stepAI) down to our speed, plus a little extra
        if (ai) o.bump = Math.max(o.bump || 0, Math.max(0, o.v - Math.max(p.v, 0)) + Math.min(3, impact * 0.15));
        if (this.time > (p.contactCooldown || 0)) {
          p.contactCooldown = this.time + 0.45;
          p.v += Math.min(2, impact * 0.08);
        }
      }
      if (impact > 4 && this.time > (p.hitCooldown || 0)) { p.hitCooldown = this.time + 0.6; p.damage = Math.min(100, p.damage + Math.min(15, impact * 0.5)); this.audio.bump(impact / 10); this.shake = Math.min(1, impact / 12); }
    }
  }

  updateProgress() {
    const L = this.track.length;
    for (const c of this.cars) {
      c.progress = c.laps * L + c.s;
      if (c.progress > 0 && this.state !== 'grid') {
        const cp = Math.floor(c.progress / 50);
        if (c.cp[cp] === undefined) c.cp[cp] = this.raceTime;
      }
    }
    this.order = [...this.cars].sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      return b.progress - a.progress;
    });
    const leader = this.order[0];
    for (const c of this.order) {
      const cp = Math.floor(c.progress / 50);
      c.gap = c === leader ? 0 : (c.cp[cp] !== undefined && leader.cp[cp] !== undefined ? c.cp[cp] - leader.cp[cp] : null);
      c.lapsDown = Math.floor((leader.progress - c.progress) / L);
    }
    this.player.position = this.order.indexOf(this.player) + 1;
  }

  playerFinished() {
    const p = this.player;
    this.state = 'finished';
    const penalty = p.pit.done || this.mode === 'timetrial' ? 0 : 10;
    p.finishTime += penalty;
    if (penalty) this.hud.message('No pit stop! +10 second penalty', 3);
    else this.hud.message('CHEQUERED FLAG!', 3);
    setTimeout(() => this.showResults(penalty), 2600);
  }

  showResults(penalty) {
    if (this.disposed || this.resultsShown) return;
    // With a missed pit stop, wait until the 10-second penalty window closes.
    // Any rival still racing then cannot finish ahead of the player's adjusted time.
    if (this.raceTime < this.player.finishTime) {
      setTimeout(() => this.showResults(penalty), 200);
      return;
    }
    const rows = this.cars.map((c) => ({ c, t: c.finished ? c.finishTime : null }))
      .sort((a, b) => a.t === null ? (b.t === null ? b.c.progress - a.c.progress : 1)
        : b.t === null ? -1 : a.t - b.t);
    const pos = rows.findIndex((r) => r.c.isPlayer) + 1;
    const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}`;
    const res = { mode: this.mode, newRecord: !!this.newRecord, classification: rows.map((r) => r.c.driver.code), position: pos, time: this.player.finishTime, bestLap: this.player.bestLap, penalty, correct: this.questions.correct, perfectStop: !!this.perfectStop, pitted: this.player.pit.done };
    Object.assign(res, {
      night: this.settings.time === 'night', wet: this.wet, fittedRainTyres: this.fittedRainTyres,
      noBarrier: !this.hitBarrier, clean: !this.hitBarrier && !this.hitCar, startedLast: this.startedLast,
      hardTyres: this.player.compound === 'hard', tyreHealth: 1 - this.player.wear,
      ghostGain: this.startingGhostTime ? this.startingGhostTime - this.ghost.time : 0,
    });
    this.resultsShown = true;
    const { reward, award, unlocks = [] } = this.onFinish(res);
    const unlockHtml = unlocks.length ? `<p class="award-earned">Unlocked: ${unlocks.join(', ')}</p>` : '';
    if (this.mode === 'timetrial') {
      const p = this.player;
      return this.hud.modal(`<div class="tag">TIME TRIAL · ${this.circuit.name.toUpperCase()}</div>
        <h2>${this.newRecord ? 'NEW RECORD! 👻' : 'Session complete'}</h2>
        <p class="big-time">${p.bestLap ? fmt(p.bestLap) : '—'}</p>
        <p>Best lap this session${this.ghost ? ` · Your record: <b>${fmt(this.ghost.time)}</b>` : ''}</p>
        <p class="small">${this.newRecord ? 'Your ghost now drives this lap. Come back and try to beat it!' : this.ghost ? 'Your ghost is still faster. Brake a little later and use the whole track!' : 'Stay within the track limits to save a ghost lap.'}</p>
        <p class="reward">+${reward} points</p>${unlockHtml}
        <div class="row center"><button data-act="menu">BACK TO GARAGE</button><button class="ghost" data-act="restart">GO AGAIN</button></div>`, {
        menu: () => this.onQuit('menu'), restart: () => this.onQuit('restart'),
      });
    }
    const winner = rows[0].t;
    const ch = this.mode === 'championship' ? this.save.champ : null;
    const champHtml = ch ? `<h3>Championship after round ${ch.history.length} of 3</h3><table class="results">${standings(ch).map((r, k) => `<tr class="${r.code === 'YOU' ? 'me' : ''}"><td>P${k + 1}</td><td>${r.code === 'YOU' ? 'You' : (this.cars.find((c) => c.driver.code === r.code)?.driver.name || r.code)}</td><td>+${r.last} this race</td><td><b>${r.pts} pts</b></td></tr>`).join('')}</table>
      ${ch.done ? `<p class="reward">${standings(ch)[0].code === 'YOU' ? '🏆 YOU ARE THE WORLD CHAMPION! 🏆' : `Season over: you finished P${standings(ch).findIndex((r) => r.code === 'YOU') + 1} in the championship.`}</p>` : ''}` : '';
    this.hud.modal(`<div class="tag">CHEQUERED FLAG · ${this.circuit.name.toUpperCase()}</div>
      <h2>${pos === 1 ? 'YOU WIN!' : pos <= 3 ? `Podium! P${pos}` : `You finished P${pos}`}</h2>
      <table class="results">${rows.map((r, k) => `<tr class="${r.c.isPlayer ? 'me' : ''}"><td>P${k + 1}</td><td><i style="background:${r.c.team.livery.base}"></i>${r.c.driver.name}</td><td>${r.c.team.name}</td><td>${r.t === null ? 'Still racing' : k === 0 ? fmt(r.t) : '+' + (r.t - winner).toFixed(3) + 's'}${r.c.isPlayer && penalty ? ' (incl. 10s penalty)' : ''}</td></tr>`).join('')}</table>
      <p>Best lap ${this.player.bestLap ? fmt(this.player.bestLap) : '—'} · Maths answers right first time: ${this.questions.correct}/${this.questions.asked}</p>
      <p class="reward">+${reward} points</p>${champHtml}${unlockHtml}
      ${award ? `<p class="award-earned">${award.type === 'trophy' ? 'Championship trophy' : 'Race winner’s medal'} added to your collection.</p>` : ''}
      <div class="row center">${ch && !ch.done ? `<button data-act="next">NEXT RACE: ${CIRCUITS_NAMES[ch.round]} →</button><button class="ghost" data-act="menu">GARAGE</button>`
        : `<button data-act="menu">BACK TO GARAGE</button>${ch ? '' : '<button class="ghost" data-act="restart">RACE AGAIN</button>'}`}</div>`, {
      menu: () => this.onQuit('menu'), restart: () => this.onQuit('restart'), next: () => this.onQuit('next'),
      collection: () => this.onQuit('collection'),
    });
  }

  // ---------- visuals ----------
  updateVisuals(dt, running) {
    const p = this.player;
    for (const c of this.cars) {
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      c.mesh.position.set(c.x, this.track.heightAt(c.x, c.z), c.z);
      c.mesh.rotation.order = 'YXZ';
      c.mesh.rotation.y = c.yaw;
      c.mesh.rotation.x += (-Math.atan(this.track.slopeAt(c.x, c.z, fx, fz)) - c.mesh.rotation.x) * 0.25; // nose up on climbs
      // slight body roll/pitch for weight transfer
      const body = c.mesh.userData.body;
      body.rotation.z = THREE.MathUtils.lerp(body.rotation.z, clamp(c.steer * c.v * 0.004, -0.03, 0.03), 0.2);
      animateCar(c.mesh, {
        speed: running ? c.v : 0, steer: c.steer, dt: running ? dt : 0,
        drs: c.drs || (c.isPlayer && c.boost),
        rainOn: this.wet || !!c.pit.state || (c.isPlayer && p.inPit), time: this.time,
      });
    }
    if (this.ghostMesh) {
      const g = this.ghost && p.laps >= 1 && this.state === 'racing' ? this.ghostAt(this.raceTime - p.lapStart) : null;
      this.ghostMesh.visible = !!g;
      if (g) { this.ghostMesh.position.set(g.x, this.track.heightAt ? this.track.heightAt(g.x, g.z) : 0, g.z); this.ghostMesh.rotation.y = g.yaw; }
    }
    if (this.rainMesh) this.updateRain(dt);
    for (const crew of this.scenery.crews) crew.update(this.time);
    if (this.scenery.boxMarker) {
      this.scenery.boxMarker.visible = needsTyres(p);
      this.scenery.boxMarker.material.opacity = 0.35 + Math.sin(this.time * 5) * 0.2;
    }
    this.scenery.update(dt);
    const lit = this.state === 'lights' ? this.litCount : 0;
    this.scenery.startLights.forEach((m, k) => { m.emissiveIntensity = k < lit ? 9 : 0; });
    this.updateCamera(dt);
    // sound
    const gearInfo = gearFor(p.v);
    p.gear = gearInfo.gear; p.rpm = gearInfo.rpm;
    if (this.state === 'grid' || this.state === 'lights') { p.rpm = 4000 + (this.keys.up ? 7000 : 0) * (0.85 + Math.random() * 0.15); }
    this.audio.update({ rpm: p.rpm, throttle: p.throttleIn || 0, speed: Math.abs(p.v), slide: p.slide + (p.surf?.kerb ? 0.15 : 0), paused: this.paused || (this.hud.modalOpen && this.state !== 'finished') });
    this.hud.update(dt);
  }

  updateCamera(dt) {
    const p = this.player, m = p.mesh, cam = this.camera, T = this.track;
    const fwd = new THREE.Vector3(Math.sin(p.yaw), 0, Math.cos(p.yaw));
    let mode = this.camMode;
    if (p.pit.state === 'stopped') mode = 'pit';
    if (this.state === 'grid') mode = 'grid';
    this.shake = Math.max(0, (this.shake || 0) - dt * 2);
    const kerbShake = p.surf?.kerb ? 0.03 : 0;
    const sh = (this.shake * 0.25 + kerbShake) * (Math.random() - 0.5);
    let fov = 64;
    if (mode === 'chase' || mode === 'far') {
      const back = mode === 'far' ? 11 : 7.2, up = mode === 'far' ? 3.6 : 2.25;
      const want = m.position.clone().addScaledVector(fwd, -back).add(new THREE.Vector3(0, up, 0));
      if (!this.camInit || cam.position.distanceTo(want) > 60) { cam.position.copy(want); this.camInit = true; }
      cam.position.lerp(want, 1 - Math.exp(-dt * 9));
      cam.position.y = want.y + sh;
      const look = m.position.clone().addScaledVector(fwd, 6).add(new THREE.Vector3(0, 0.95, 0));
      cam.lookAt(look);
      fov = 60 + Math.abs(p.v) / 92 * 16;
    } else if (mode === 'tcam') {
      cam.position.copy(m.localToWorld(new THREE.Vector3(0, 1.2 + sh * 0.3, -1.05)));
      cam.lookAt(m.localToWorld(new THREE.Vector3(0, 0.82, 12)));
      fov = 72 + Math.abs(p.v) / 92 * 6;
    } else if (mode === 'cockpit') {
      // Eyes just above the halo, so its bar frames the bottom of the view instead of
      // cutting across the road (at 0.95 the camera sat level with the halo's top bar).
      cam.position.copy(m.localToWorld(new THREE.Vector3(0, 1.06 + sh * 0.3, -0.05)));
      cam.lookAt(m.localToWorld(new THREE.Vector3(0, 0.75, 12)));
      fov = 76;
    } else if (mode === 'pit') {
      const b = T.boxS[p.box], P = T.pit;
      cam.position.copy(T.point(b + 7, P.side * (P.boxLat - 6))).add(new THREE.Vector3(0, 3.2 + m.position.y, 0));
      cam.lookAt(m.position.x, m.position.y + 0.5, m.position.z); fov = 55;
      this.camInit = false;
    } else if (mode === 'grid') {
      const t = this.stateT;
      const side = new THREE.Vector3(-fwd.z, 0, fwd.x);
      cam.position.copy(m.position).addScaledVector(fwd, 6 - t * 4).addScaledVector(side, 3.5).add(new THREE.Vector3(0, 1.2 + t * 0.5, 0));
      cam.lookAt(m.position.x, 0.6, m.position.z); fov = 50;
      this.camInit = false;
    }
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix(); }
    // shadows follow the player
    this.sun.target.position.copy(m.position);
    this.sun.position.copy(m.position).addScaledVector(this.sunDir, 220);
  }

  render() {
    if (this.composer) this.composer.render(); else this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    removeEventListener('keydown', this.onKeyDown); removeEventListener('keyup', this.onKeyUp);
    removeEventListener('blur', this.onBlur); removeEventListener('resize', this.onResize);
    this.audio.stop();
    this.hud.dispose();
    this.scene.traverse((o) => { o.geometry?.dispose?.(); });
    this.composer?.dispose?.();
    this.renderer.dispose(); this.renderer.forceContextLoss?.();
    this.renderer.domElement.remove();
  }
}


const fmtLap = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}`;
const CIRCUITS_NAMES = ['Silverstone', 'Monaco', 'Monza'];
// Championship table, best first: [{ code, pts, last }]
export function standings(ch) {
  return Object.entries(ch.pts).map(([code, pts]) => ({ code, pts, last: ch.history.at(-1)?.[code] ?? 0 })).sort((a, b) => b.pts - a.pts);
}

// 8-speed gearbox approximation for the HUD and engine sound.
const GEAR_TOP = [0, 22, 33, 44, 54, 64, 74, 84, 999];
export function gearFor(v) {
  const av = Math.abs(v);
  if (v < -0.3) return { gear: 'R', rpm: 5000 + av * 300 };
  if (av < 0.5) return { gear: 'N', rpm: 4000 };
  let g = 1; while (g < 8 && av > GEAR_TOP[g]) g++;
  const lo = g === 1 ? 0 : GEAR_TOP[g - 1], hi = g === 8 ? 96 : GEAR_TOP[g];
  return { gear: g, rpm: 6500 + clamp((av - lo) / (hi - lo), 0, 1) * 5500 };
}
