// Menus, garage (with 3D car preview), quests, save data and starting races.
import * as THREE from 'three';
import { CIRCUITS } from './track.js';
import { CIRCUIT_DATA } from './circuitData.js';
import { CARS, TEAMS, DIFFICULTY, POINTS_FOR_POSITION, DRIVERS, DRIVER_STYLES } from './data.js';
import { buildCar } from './carModel.js';
import { Race, standings } from './race.js';
import { LIVERIES, FINISHES, isUnlocked, requirement, statValue, playerTeam, defaultDesign } from './liveries.js';
import { liveryPreviewURL } from './textures.js';
import { renderAwards } from './awards.js';
import { icon } from './icons.js';
import { REWARDS, REWARD_PAINTS, applyRewardAppearance, equipReward, recordRewardProgress, rewardLoadout, rewardOwned, rewardProgress } from './rewards.js';

const $ = (id) => document.getElementById(id);
const today = () => new Date().toLocaleDateString('en-CA');

// ---------- save data ----------
const DEFAULT_SETTINGS = { mode: 'race', weather: 'dry', laps: 3, difficulty: 'rookie', time: 'day', assist: true, racingLine: true, camera: 'chase', quality: 'high' };
let save;
try { save = JSON.parse(localStorage.apexMaths || 'null'); } catch { save = null; }
save = { owned: [0], car: 0, engine: 0, tyres: 0, ers: 0, crew: 0, track: 0, ...freshRewards(), ...save };
save.settings = Object.assign({}, DEFAULT_SETTINGS, save.settings || {});
save.design = Object.assign(defaultDesign(), save.design || {});
save.liveries ||= []; save.finishes ||= ['gloss', 'matte']; save.seenLiveries ||= ['factory'];
if (save.car >= CARS.length) save.car = 0;
// A season started with the old made-up drivers can't continue with the new names.
if (save.champ && !save.champ.done && Object.keys(save.champ.pts).some(k => k !== 'YOU' && !DRIVERS.some(d => d.code === k))) save.champ = null;
const persist = () => { try { localStorage.apexMaths = JSON.stringify(save); } catch { /* storage unavailable */ } };
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}`;

function freshRewards() {
  return {
    points: 0, daily: '', races: 0, correct: 0, podiums: 0, wins: 0,
    perfectDone: false, monacoWin: false, championWin: false,
    questRace: false, questMath: false, questPodium: false, questWin: false,
    questMonaco: false, questPerfect: false, questChampion: false,
    questRaces10: false, questMath15: false, questPodium10: false, questWins5: false,
    questTour: false, questMath40: false, questTitle: false, questRaces50: false,
    awards: [], titles: 0, season: 0, champ: null, best: {}, ghosts: {}, newUnlocks: [], rewardProgress: {}, challengeRewards: [],
  };
}

const resetDialog = $('resetRewardsDialog');
$('resetRewards').onclick = () => {
  resetDialog.returnValue = '';
  resetDialog.showModal();
};
resetDialog.addEventListener('close', () => {
  if (resetDialog.returnValue !== 'reset') return;

  const next = { ...save, ...freshRewards() };
  next.rewardEquipped = rewardLoadout(next);
  next.rewardPaintColours = Object.fromEntries(Object.entries(save.rewardPaintColours ?? {})
    .filter(([id]) => save.rewardPurchases?.includes(id)));
  next.seenLiveries = save.seenLiveries.filter(id => LIVERIES.some(livery => livery.id === id && isUnlocked(livery, next)));
  const equipped = LIVERIES.find(livery => livery.id === save.design.id);
  if (equipped && !isUnlocked(equipped, next)) {
    next.design = { ...save.design, id: 'factory', colours: null };
  }
  try {
    localStorage.apexMaths = JSON.stringify(next);
  } catch {
    toast('Could not reset your saved rewards.');
    return;
  }
  save = next;
  render();
  toast('Rewards and achievements reset.');
});

// ---------- menu rendering ----------
function circuitSvg(id) {
  const pts = CIRCUIT_DATA[id].points;
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
  const pad = 60;
  const d = 'M' + pts.map(([x, z]) => `${(x - minX + pad).toFixed(0)},${(z - minZ + pad).toFixed(0)}`).join(' L') + ' Z';
  return `<svg viewBox="0 0 ${maxX - minX + pad * 2} ${maxZ - minZ + pad * 2}" preserveAspectRatio="xMidYMid meet"><path d="${d}" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="44" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="currentColor" stroke-width="22" stroke-linejoin="round"/></svg>`;
}

function render() {
  $('points').textContent = `${save.points} PTS`;
  $('garageBalance').textContent = `${save.points.toLocaleString('en-GB')} PTS available`;
  const display = $('awardShelf');
  display.innerHTML = renderAwards(save.awards, CIRCUITS);
  display.classList.toggle('lit-display', rewardLoadout(save).display === 'case');
  const S = save.settings;
  const champMode = S.mode === 'championship', ch = save.champ;
  if (champMode && (!ch || ch.done)) save.track = 0; else if (champMode) save.track = ch.round;
  $('champ').innerHTML = !champMode ? '' : `<div class="champ-box"><div><div class="tag">WORLD CHAMPIONSHIP · 3 ROUNDS</div>
      <h3>${ch && !ch.done ? `Round ${ch.round + 1} of 3: ${CIRCUITS[ch.round].name}` : 'Silverstone → Monaco → Monza'}</h3>
      <p class="small">F1 points for every race: 25, 18, 15, 12, 10, 8. Most points after Monza wins the title (and a big points bonus).</p></div>
      ${ch && !ch.done ? `<table class="results">${standings(ch).map((r, k) => `<tr class="${r.code === 'YOU' ? 'me' : ''}"><td>P${k + 1}</td><td>${r.code === 'YOU' ? 'You' : DRIVERS.find((d) => d.code === r.code)?.name || r.code}</td><td><b>${r.pts} pts</b></td></tr>`).join('')}</table>
      <button class="ghost" id="newSeason">START A NEW SEASON</button>` : ''}</div>`;
  if ($('newSeason')) $('newSeason').onclick = () => { save.champ = null; persist(); render(); };
  $('tracks').classList.toggle('locked', champMode);
  $('tracks').innerHTML = CIRCUITS.map((c, i) => `
    <button class="circuit ${save.track === i ? 'selected' : ''}" data-track="${i}">
      <div class="c-map">${circuitSvg(c.id)}</div>
      <div class="c-info"><div class="tag">${c.flag} ${c.country}</div><h3>${c.name}</h3><p class="small">${c.desc}</p>
      <div class="small">${c.length} · ${c.turns} turns · Best lap <b>${save.best[c.id] ? fmt(save.best[c.id]) : '—'}</b>${save.ghosts?.[c.id] ? ` · 👻 ${fmt(save.ghosts[c.id].time)}` : ''}</div></div>
    </button>`).join('');
  document.querySelectorAll('[data-track]').forEach((b) => b.onclick = () => { if (champMode) return toast('The championship picks the circuit for you.'); save.track = +b.dataset.track; persist(); render(); });

  const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-set="${key}" data-val="${v}" class="${String(S[key]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  $('settings').innerHTML = `
    <label>Mode ${seg('mode', [['race', 'Race'], ['timetrial', 'Time trial'], ['championship', 'Championship']])}</label>
    <label>Weather ${seg('weather', [['dry', '☀️ Dry'], ['rain', '🌧 Wet']])}</label>
    <label>Laps ${seg('laps', [[2, '2'], [3, '3'], [5, '5']])}</label>
    <label>Rivals ${seg('difficulty', Object.entries(DIFFICULTY).map(([k, d]) => [k, d.label]))}</label>
    <label>Time ${seg('time', [['day', 'Day'], ['night', 'Night']])}</label>
    <label>Braking assist ${seg('assist', [[true, 'On'], [false, 'Off']])}</label>
    <label>Racing line ${seg('racingLine', [[true, 'Show'], [false, 'Hide']])}</label>
    <label>Camera ${seg('camera', [['chase', 'Chase'], ['tcam', 'T-cam'], ['cockpit', 'Cockpit']])}</label>
    <label>Graphics ${seg('quality', [['high', 'High'], ['low', 'Fast']])}</label>`;
  $('start').textContent = S.mode === 'timetrial' ? 'START TIME TRIAL →' : champMode ? `${ch && !ch.done ? 'RACE ROUND ' + (ch.round + 1) : 'START THE SEASON'} →` : 'LIGHTS OUT →';
  $('rivals').innerHTML = DRIVERS.slice(0, 5).map((d) => {
    const st = DRIVER_STYLES[d.code];
    return `<div class="rival ${st.toughest ? 'toughest' : ''}"><b>${d.code}</b><div><h3>${d.name}</h3><div class="tag">${st.toughest ? 'TOUGHEST RIVAL · ' : ''}${st.label.toUpperCase()}</div><p class="small">${st.desc}</p></div></div>`;
  }).join('');
  document.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => {
    let v = b.dataset.val; if (v === 'true') v = true; else if (v === 'false') v = false; else if (/^\d+$/.test(v)) v = +v;
    save.settings[b.dataset.set] = v; persist(); render();
  });

  renderGarage();

  const quests = [
    ['daily', 'Daily reward', 'Collect 150 points once per day.', 150, save.daily !== today(), save.daily === today()],
    ['questRace', 'Race finisher', 'Finish your first race.', 200, save.races >= 1, save.questRace],
    ['questMath', 'Pit wall genius', `Answer 3 pit-stop questions right first time (${Math.min(3, save.correct)}/3).`, 300, save.correct >= 3, save.questMath],
    ['questPerfect', 'Lightning stop', 'Do a pit stop in under 2.5 seconds.', 250, save.perfectDone, save.questPerfect],
    ['questPodium', 'Podium place', 'Finish in the top 3.', 300, save.podiums >= 1, save.questPodium],
    ['questWin', 'Race winner', 'Win a race.', 500, save.wins >= 1, save.questWin],
    ['questMonaco', 'King of Monaco', 'Win at Monaco.', 600, save.monacoWin, save.questMonaco],
    ['questChampion', 'World Champion', 'Win a race on Champion difficulty.', 1000, save.championWin, save.questChampion],
  ];
  const count = (n, of) => `(${Math.min(n, of)}/${of})`;
  const winCircuits = new Set(save.awards.filter(a => a.type === 'medal').map(a => a.circuit)).size;
  const bigQuests = [
    ['questRaces10', 'Regular racer', `Finish 10 races ${count(save.races, 10)}.`, 600, save.races >= 10, save.questRaces10],
    ['questMath15', 'Maths machine', `Answer 15 pit-stop questions right first time ${count(save.correct, 15)}.`, 900, save.correct >= 15, save.questMath15],
    ['questPodium10', 'Podium regular', `Finish in the top 3 ten times ${count(save.podiums, 10)}.`, 1200, save.podiums >= 10, save.questPodium10],
    ['questWins5', 'Race ace', `Win 5 races ${count(save.wins, 5)}.`, 1500, save.wins >= 5, save.questWins5],
    ['questTour', 'Grand tour', `Win a race at Silverstone, Monaco and Monza ${count(winCircuits, 3)}.`, 2000, winCircuits >= 3, save.questTour],
    ['questMath40', 'Maths master', `Answer 40 pit-stop questions right first time ${count(save.correct, 40)}.`, 2500, save.correct >= 40, save.questMath40],
    ['questTitle', 'Title winner', `Win a 3-round championship ${count(save.titles || 0, 1)}.`, 3000, (save.titles || 0) >= 1, save.questTitle],
    ['questRaces50', 'Racing legend', `Finish 50 races ${count(save.races, 50)}.`, 4000, save.races >= 50, save.questRaces50],
  ];
  const questCard = ([k, name, desc, pts, ready, claimed]) => `
    <div class="card quest ${claimed ? 'done' : ready ? 'ready' : ''}"><h3>${name}</h3><p class="small">${desc}</p>
    <button data-claim="${k}" data-pts="${pts}" ${!ready || claimed ? 'disabled' : ''}>${claimed ? 'CLAIMED ✓' : `CLAIM ${pts.toLocaleString('en-GB')} PTS`}</button></div>`;
  $('questCards').innerHTML = `<h3 class="quest-group">Getting started</h3><div class="grid">${quests.map(questCard).join('')}</div>
    <h3 class="quest-group">Long-term goals</h3><p class="small">These take a while. Keep racing to work towards them.</p><div class="grid">${bigQuests.map(questCard).join('')}</div>`;
  document.querySelectorAll('[data-claim]').forEach((b) => b.onclick = () => {
    const k = b.dataset.claim;
    if (k === 'daily') save.daily = today(); else save[k] = true;
    save.points += +b.dataset.pts; persist(); render();
  });
}

const garageTabs = [...document.querySelectorAll('.garage-tabs [role="tab"]')];
const garageContent = $('garageContent');
let garagePick = null;        // the tile being looked at, e.g. 'reward:rims', 'livery:galaxy', 'car:1'
let paintFilter = 'all';
const thumbCache = new Map();

function selectGarageTab(selected) {
  for (const tab of garageTabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    $(tab.getAttribute('aria-controls')).hidden = !active;
  }
  if (garagePick) { garagePick = null; renderGarage(); }
  const top = selected.closest('.garage-topbar').getBoundingClientRect().top;
  if (top < 0) selected.closest('.garage-topbar').scrollIntoView({ block: 'start' });
}

garageTabs.forEach((tab, index) => {
  tab.onclick = () => selectGarageTab(tab);
  tab.onkeydown = event => {
    const target = {
      ArrowLeft: (index + garageTabs.length - 1) % garageTabs.length,
      ArrowRight: (index + 1) % garageTabs.length,
      Home: 0,
      End: garageTabs.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    garageTabs[target].focus();
    selectGarageTab(garageTabs[target]);
  };
});

// ---------- garage items: one description of every tile ----------
const TONES = { parts: 'looks', people: 'looks', garageKit: 'looks', paints: 'looks', cars: 'perf', chassis: 'perf', performance: 'perf', challenges: 'gold', collection: 'gold' };
const APPEARANCE_SHELF = { helmet: 'people', uniform: 'people', signature: 'people', lights: 'garageKit', turntable: 'garageKit' };
const SHELF_NAMES = {
  parts: 'Car parts', people: 'Driver and crew', garageKit: 'Garage', paints: 'Paint job', chassis: 'Specialist chassis',
  performance: 'Performance package', challenges: 'Challenge reward', collection: 'Trophy room', cars: 'Car', upgrades: 'Team upgrade',
};
// Slots you can see on the 3D car (so they can be tried on before buying).
const VISIBLE_SLOTS = ['paint', 'wheels', 'numbers', 'halo', 'helmet', 'wing', 'garage', 'tail', 'finish', 'body', 'turntable', 'signature', 'chassis', 'graphic'];
const UPGRADES = [
  ['engine', 'Engine', 'engine', '+3 km/h top speed for each level.'],
  ['tyres', 'Tyres', 'tyres', 'More grip in the corners for each level.'],
  ['ers', 'ERS battery', 'battery', 'Your boost lasts longer for each level.'],
  ['crew', 'Pit crew', 'crew', 'Faster pit stops for each level.'],
];

function rewardShelf(item) {
  if (item.slot === 'paint') return 'paints';
  if (item.group === 'Appearance') return APPEARANCE_SHELF[item.id] ?? 'parts';
  if (item.group === 'Performance') return item.slot === 'chassis' ? 'chassis' : 'performance';
  if (item.group === 'Challenges') return 'challenges';
  return 'collection';
}

function thumb(colours, pattern) {
  const key = colours.join() + pattern;
  if (!thumbCache.has(key)) {
    thumbCache.set(key, liveryPreviewURL({ livery: { base: colours[0], accent: colours[1], stripe: colours[2], pattern } }));
  }
  return thumbCache.get(key);
}

function rewardInfo(item) {
  const loadout = rewardLoadout(save), progress = rewardProgress(save);
  const owned = rewardOwned(save, item), equipped = loadout[item.slot] === item.id;
  const price = item.price.toLocaleString('en-GB');
  const short = Math.max(0, item.price - save.points);
  const needsTitle = !owned && ['works', 'case'].includes(item.id) && !save.titles;
  const shelf = rewardShelf(item);
  const info = { key: `reward:${item.id}`, name: item.name, desc: item.description, shelf, owned, equipped };
  if (item.slot === 'paint') {
    info.thumb = thumb(save.rewardPaintColours?.[item.id] ?? REWARD_PAINTS[item.id], REWARD_PAINTS[item.id][3]);
  } else info.icon = icon(item.id);
  if (equipped) Object.assign(info, { chip: `${icon('check', 'i-inline')}Equipped`, chipClass: 'equipped', action: 'Take it off' });
  else if (owned) Object.assign(info, { chip: 'Owned', chipClass: 'owned', action: 'Equip' });
  else if (!item.price) Object.assign(info, { chip: `${icon('lock', 'i-inline')}${progress[item.id] ?? 'Challenge'}`, chipClass: 'locked', action: `${icon('lock', 'i-inline')}Complete the challenge to earn it`, disabled: true, challenge: true });
  else if (needsTitle) Object.assign(info, { chip: `${icon('lock', 'i-inline')}Champions`, chipClass: 'locked', action: `${icon('lock', 'i-inline')}Win a championship, then ${price} PTS`, disabled: true });
  else if (short) Object.assign(info, { chip: `${price} PTS`, chipClass: 'price short', action: `Need ${short.toLocaleString('en-GB')} more PTS`, disabled: true });
  else Object.assign(info, { chip: `${price} PTS`, chipClass: 'price', action: `Buy and equip · ${price} PTS` });
  if (!item.price && progress[item.id]) info.progress = `Progress: ${progress[item.id]}`;
  if (equipped && item.styles) info.styles = { id: item.id, options: item.styles };
  if (!equipped && loadout[item.slot]) info.replaces = REWARDS.find(r => r.id === loadout[item.slot])?.name;
  else if (!equipped && item.slot === 'paint') info.replaces = `${(LIVERIES.find(l => l.id === save.design.id) ?? LIVERIES[0]).name} livery`;
  info.note = item.group === 'Performance' ? `${icon('bolt', 'i-inline')}Changes how your car drives.`
    : item.slot === 'crew' || item.slot === 'radio' || item.slot === 'board' ? `${icon('eye', 'i-inline')}Look out for this during your races.`
      : item.slot === 'display' ? `${icon('case', 'i-inline')}Shows in the Collection tab.`
        : `${icon('palette', 'i-inline')}Looks only. It doesn’t change your speed.`;
  if (VISIBLE_SLOTS.includes(item.slot)) {
    info.tryOn = s => {
      s.rewardPurchases = [...(s.rewardPurchases ?? []), item.id];
      s.challengeRewards = [...(s.challengeRewards ?? []), item.id];
      s.rewardEquipped = { ...(s.rewardEquipped ?? {}), [item.slot]: item.id };
    };
  }
  info.run = () => {
    const error = equipReward(save, item.id);
    if (error) return toast(error);
    const nowEquipped = rewardLoadout(save)[item.slot] === item.id;
    toast(`${item.name} ${!owned ? 'bought and equipped' : nowEquipped ? 'equipped' : 'taken off'}.`);
  };
  return info;
}

function liveryInfo(l) {
  const paint = rewardLoadout(save).paint;
  const unlocked = isUnlocked(l, save), equipped = !paint && save.design.id === l.id;
  const base = TEAMS[CARS[save.car].team];
  const cols = l.colours || [base.livery.base, base.livery.accent, base.livery.stripe];
  const pts = l.unlock?.points, short = pts ? Math.max(0, pts - save.points) : 0;
  const info = { key: `livery:${l.id}`, name: l.name, desc: l.blurb, shelf: 'paints', thumb: thumb(cols, l.pattern), owned: unlocked, equipped,
    isNew: unlocked && !save.seenLiveries.includes(l.id), note: `${icon('palette', 'i-inline')}Looks only. It doesn’t change your speed.` };
  if (equipped) Object.assign(info, { chip: `${icon('check', 'i-inline')}Equipped`, chipClass: 'equipped', action: `${icon('check', 'i-inline')}On your car`, disabled: true });
  else if (unlocked) Object.assign(info, { chip: 'Owned', chipClass: 'owned', action: 'Equip' });
  else if (!pts) Object.assign(info, { chip: `${icon('lock', 'i-inline')}${Math.min(statValue(save, l.unlock.stat), l.unlock.n)}/${l.unlock.n}`, chipClass: 'locked', action: `${icon('lock', 'i-inline')}${l.unlock.text}`, disabled: true, challenge: true, progress: `To earn it: ${requirement(l, save)}` });
  else if (short) Object.assign(info, { chip: `${pts} PTS`, chipClass: 'price short', action: `Need ${short} more PTS`, disabled: true });
  else Object.assign(info, { chip: `${pts} PTS`, chipClass: 'price', action: `Buy and equip · ${pts} PTS` });
  if (l.finish) info.desc += ` Comes with a ${FINISHES[l.finish].name.toLowerCase()} finish.`;
  info.tryOn = s => {
    if (s.rewardEquipped) { delete s.rewardEquipped.paint; if (l.finish) delete s.rewardEquipped.finish; }
    s.design = { ...s.design, id: l.id, colours: null, finish: l.finish ?? s.design.finish };
  };
  info.run = () => {
    if (!isUnlocked(l, save)) {
      if (!pts) return toast(`Locked: ${l.unlock.text}`);
      if (save.points < pts) return toast(`${l.name} costs ${pts} points.`);
      save.points -= pts; save.liveries.push(l.id); toast(`${l.name} unlocked! 🎉`);
    }
    if (save.rewardEquipped) {
      delete save.rewardEquipped.paint;
      if (l.finish) delete save.rewardEquipped.finish;
    }
    save.design.id = l.id; save.design.colours = null;
    if (l.finish) { if (!save.finishes.includes(l.finish)) save.finishes.push(l.finish); save.design.finish = l.finish; }
  };
  return info;
}

function carInfo(i) {
  const c = CARS[i], t = TEAMS[c.team], owned = save.owned.includes(i), equipped = save.car === i;
  const short = Math.max(0, c.price - save.points), price = c.price.toLocaleString('en-GB');
  const info = { key: `car:${i}`, name: c.name, desc: `${t.name} · #${t.number}. ${c.blurb}`, shelf: 'cars', owned, equipped,
    swatch: `linear-gradient(100deg,${t.livery.base} 55%,${t.livery.accent} 55% 75%,${t.livery.stripe} 75%)`,
    stats: [['Top speed', Math.round(c.vmax * 3.6), 'km/h', 300, 350], ['Grip', Math.round(c.grip * 100), '', 90, 112]],
    note: `${icon('bolt', 'i-inline')}Each car drives differently. Upgrades carry over.` };
  if (equipped) Object.assign(info, { chip: `${icon('check', 'i-inline')}Driving`, chipClass: 'equipped', action: `${icon('check', 'i-inline')}You’re driving this car`, disabled: true });
  else if (owned) Object.assign(info, { chip: 'Owned', chipClass: 'owned', action: 'Drive this car' });
  else if (short) Object.assign(info, { chip: `${price} PTS`, chipClass: 'price short', action: `Need ${short.toLocaleString('en-GB')} more PTS`, disabled: true });
  else Object.assign(info, { chip: `${price} PTS`, chipClass: 'price', action: `Unlock and drive · ${price} PTS` });
  info.tryOn = s => { s.car = i; };
  info.run = () => chooseCar(i, true);
  return info;
}

function pickInfo(key) {
  if (!key) return null;
  const [kind, id] = key.split(':');
  if (kind === 'reward') { const item = REWARDS.find(r => r.id === id); return item && rewardInfo(item); }
  if (kind === 'livery') { const l = LIVERIES.find(x => x.id === id); return l && liveryInfo(l); }
  if (kind === 'car') return carInfo(+id);
  return null;
}

function tileHTML(info) {
  const art = info.thumb ? `<span class="tile-art thumb" style="background-image:url(${info.thumb})"></span>`
    : info.swatch ? `<span class="tile-art swatch-art" style="background:${info.swatch}"></span>`
      : `<span class="tile-art">${info.icon}</span>`;
  const cls = ['tile', `tone-${TONES[info.shelf] ?? 'looks'}`, info.equipped ? 'is-equipped' : '', garagePick === info.key ? 'is-picked' : '', info.isNew ? 'is-new' : ''].join(' ');
  return `<button type="button" class="${cls}" data-pick="${info.key}" aria-pressed="${garagePick === info.key}">
    ${art}<span class="tile-name">${info.name}${info.isNew ? ' <em>NEW</em>' : ''}</span>
    <span class="tile-desc">${info.desc}</span>
    <span class="chip ${info.chipClass}">${info.chip}</span></button>`;
}

function renderGarage() {
  // Paint: liveries, paint packs and challenge liveries in one place.
  const paints = [...LIVERIES.map(liveryInfo), ...REWARDS.filter(r => r.slot === 'paint').map(rewardInfo)];
  const filters = { all: () => true, owned: p => p.owned, shop: p => !p.owned && !p.challenge, challenge: p => !p.owned && p.challenge };
  $('paintFilters').innerHTML = [['all', 'All'], ['owned', 'Owned'], ['shop', 'Buy with points'], ['challenge', 'Earn in races']]
    .map(([k, label]) => `<button type="button" data-filter="${k}" aria-pressed="${paintFilter === k}">${label} <span>${paints.filter(filters[k]).length}</span></button>`).join('');
  $('paintFilters').querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { paintFilter = b.dataset.filter; renderGarage(); });

  const shelves = { paints: paints.filter(filters[paintFilter]), cars: CARS.map((_, i) => carInfo(i)) };
  for (const item of REWARDS) if (item.slot !== 'paint') (shelves[rewardShelf(item)] ??= []).push(rewardInfo(item));
  for (const shelf of garageContent.querySelectorAll('[data-shelf]')) {
    const list = shelves[shelf.dataset.shelf] ?? [];
    shelf.innerHTML = list.length ? list.map(tileHTML).join('') : '<p class="small empty">Nothing here yet.</p>';
  }
  garageContent.querySelectorAll('[data-pick]').forEach(tile => tile.onclick = () => {
    garagePick = garagePick === tile.dataset.pick ? null : tile.dataset.pick;
    const [kind, id] = tile.dataset.pick.split(':');
    if (kind === 'livery' && !save.seenLiveries.includes(id) && isUnlocked(LIVERIES.find(l => l.id === id), save)) { save.seenLiveries.push(id); persist(); }
    renderGarage();
    garageContent.querySelector(`[data-pick="${tile.dataset.pick}"]`)?.focus({ preventScroll: true });
  });

  $('upgrades').innerHTML = UPGRADES.map(([k, name, iconName, desc]) => {
    const lvl = save[k], cost = 200 * (lvl + 1), max = lvl >= 5;
    return `<div class="upgrade-row"><span class="upgrade-icon tone-perf">${icon(iconName)}</span>
      <div><b>${name}</b> <span class="small">Level ${lvl} of 5</span><div class="small">${desc}</div></div>
      <div class="pips" aria-hidden="true">${[0, 1, 2, 3, 4].map((n) => `<i class="${n < lvl ? 'on' : ''}"></i>`).join('')}</div>
      <button type="button" class="btn-sm" data-up="${k}" ${max || save.points < cost ? 'disabled' : ''}>${max ? 'Max level' : `+1 · ${cost} PTS`}</button></div>`;
  }).join('');
  document.querySelectorAll('[data-up]').forEach((b) => b.onclick = () => upgrade(b.dataset.up));

  renderDesigner();
  renderDetail();
  updatePreviewCar();
}

function renderDetail() {
  const panel = $('garageDetail');
  const info = pickInfo(garagePick);
  panel.classList.toggle('has-pick', !!info);
  if (!info) {
    panel.innerHTML = `<p class="detail-empty">${icon('tap', 'i-inline')}Tap any item to see what it does and try it on your car.</p>`;
    return;
  }
  const art = info.thumb ? `<span class="detail-art thumb" style="background-image:url(${info.thumb})"></span>`
    : info.swatch ? `<span class="detail-art" style="background:${info.swatch}"></span>`
      : `<span class="detail-art tone-${TONES[info.shelf] ?? 'looks'}">${info.icon}</span>`;
  const stats = info.stats ? `<div class="detail-stats">${info.stats.map(([label, v, unit, lo, hi]) =>
    `<div><span>${label}</span><i><b style="width:${Math.round(Math.max(8, Math.min(100, (v - lo) / (hi - lo) * 100)))}%"></b></i><span>${v}${unit ? ' ' + unit : ''}</span></div>`).join('')}</div>` : '';
  panel.innerHTML = `
    <div class="detail-head">${art}<div class="detail-title"><div class="detail-kind">${SHELF_NAMES[info.shelf]}</div><h3>${info.name}</h3></div>
      <button type="button" class="detail-close" id="detailClose" aria-label="Close">✕</button></div>
    <p class="detail-desc">${info.desc}</p>
    ${stats}
    <p class="detail-note">${info.note}${info.tryOn && !info.equipped ? ' <b>Showing on your car now.</b>' : ''}</p>
    ${info.progress ? `<p class="detail-progress">${info.progress}</p>` : ''}
    ${info.replaces ? `<p class="detail-note">Replaces: ${info.replaces}</p>` : ''}
    ${info.styles ? `<label class="detail-style">Style <select id="detailStyle">${info.styles.options.map((style, i) =>
      `<option value="${i}" ${(save.rewardStyles?.[info.styles.id] ?? 0) === i ? 'selected' : ''}>${style}</option>`).join('')}</select></label>` : ''}
    <button type="button" id="detailAction" class="${info.equipped && !info.disabled ? 'ghost' : ''}" ${info.disabled ? 'disabled' : ''}>${info.action}</button>`;
  $('detailClose').onclick = () => {
    const key = garagePick;
    garagePick = null; renderGarage();
    garageContent.querySelector(`[data-pick="${key}"]`)?.focus({ preventScroll: true });
  };
  $('detailAction').onclick = () => { info.run(); saveGarageChange(); };
  if (info.styles) {
    $('detailStyle').onchange = (e) => {
      save.rewardStyles ??= {};
      save.rewardStyles[info.styles.id] = +e.target.value;
      persist();
      updatePreviewCar();
    };
  }
}

function saveGarageChange() {
  const active = document.activeElement;
  const key = ['pick', 'finish', 'up', 'col'].find(name => active.dataset?.[name] !== undefined);
  const selector = key ? `[data-${key}="${active.dataset[key]}"]` : active.id ? `#${active.id}` : null;
  persist();
  render();
  if (selector) document.querySelector(selector)?.focus({ preventScroll: true });
}

function toast(text) { const t = $('toast'); t.textContent = text; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
function chooseCar(i, quiet) {
  if (!save.owned.includes(i)) {
    if (save.points < CARS[i].price) return toast('Not enough points yet — race, answer questions and claim quests!');
    save.points -= CARS[i].price; save.owned.push(i);
    if (quiet) toast(`${CARS[i].name} unlocked! 🎉`);
  }
  save.car = i;
  if (!quiet) saveGarageChange();
}
function upgrade(k) {
  const cost = 200 * (save[k] + 1);
  if (save[k] >= 5) return;
  if (save.points < cost) return toast('Not enough points yet.');
  save.points -= cost; save[k]++; saveGarageChange();
}

document.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => {
  document.querySelectorAll('[data-tab], .panel').forEach((e) => e.classList.remove('active'));
  b.classList.add('active'); $(b.dataset.tab).classList.add('active');
  preview.active = b.dataset.tab === 'garage';
  $('menu').classList.toggle('in-garage', preview.active);
});

// ---------- livery designer ----------
function renderDesigner() {
  const d = save.design;
  const team = applyRewardAppearance(playerTeam(save), save);
  const cols = [team.livery.base, team.livery.accent, team.livery.stripe];
  const paint = team.gear.paint;
  const current = paint ? REWARDS.find(item => item.id === paint)?.name : (LIVERIES.find(l => l.id === d.id) ?? LIVERIES[0]).name;
  $('designer').innerHTML = `
    <p class="small designer-for">Changes apply to your equipped paint job: <b>${current}</b></p>
    <div class="field"><b>Colours</b><div class="swatches">
      ${['Main', 'Accent', 'Detail'].map((n, k) => `<label><input type="color" data-col="${k}" value="${cols[k]}">${n}</label>`).join('')}
      <button type="button" class="btn-sm" id="resetCols">Reset colours</button></div></div>
    <div class="field"><b>Paint finish</b><div class="finishes">
      ${Object.entries(FINISHES).map(([k, f]) => { const owned = save.finishes.includes(k); return `<button type="button" data-finish="${k}" aria-pressed="${team.livery.finish === k}" class="${team.livery.finish === k ? 'on' : owned ? '' : 'locked'}">${f.name}${owned ? '' : ` · ${f.price} PTS`}</button>`; }).join('')}
    </div>${team.gear.finish ? '<p class="small active-finish">Carbon fibre equipped</p>' : ''}</div>
    <div class="field"><b><label for="carNum">Car number</label></b><input class="numinput" id="carNum" type="number" min="1" max="99" value="${team.number}"></div>
`;
  document.querySelectorAll('[data-col]').forEach((inp) => {
    inp.onchange = () => {
      const colours = cols.slice();
      colours[+inp.dataset.col] = inp.value;
      if (paint) {
        save.rewardPaintColours ??= {};
        save.rewardPaintColours[paint] = colours;
      } else save.design.colours = colours;
      saveGarageChange();
    };
  });
  $('resetCols').onclick = () => {
    if (paint && save.rewardPaintColours) delete save.rewardPaintColours[paint];
    if (!paint) save.design.colours = null;
    saveGarageChange();
  };
  document.querySelectorAll('[data-finish]').forEach((b) => b.onclick = () => {
    const k = b.dataset.finish, f = FINISHES[k];
    if (!save.finishes.includes(k)) {
      if (save.points < f.price) return toast(`${f.name} paint costs ${f.price} points.`);
      save.points -= f.price; save.finishes.push(k); toast(`${f.name} paint unlocked!`);
    }
    if (save.rewardEquipped) delete save.rewardEquipped.finish;
    save.design.finish = k;
    saveGarageChange();
  });
  $('carNum').onchange = (e) => { const n = Math.max(1, Math.min(99, Math.round(+e.target.value) || 1)); save.design.number = n; saveGarageChange(); };

}

// ---------- garage 3D preview ----------
const preview = { active: false };
function initPreview() {
  const canvas = $('carPreview');
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 0.95; r.shadowMap.enabled = true;
  const scene = new THREE.Scene();
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x1a1f29);
  for (const [x, y, z, w, h] of [[0, 8, 0, 12, 4], [10, 4, 4, 2, 6], [-10, 4, -4, 2, 6]]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    panel.position.set(x, y, z); panel.lookAt(0, 0, 0); env.add(panel);
  }
  const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(env, 0.03).texture;
  scene.environmentIntensity = 1.5;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.5); key.position.set(4, 8, 5); key.castShadow = true; key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); scene.add(key);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(5, 64), new THREE.MeshStandardMaterial({ color: 0x1b2230, roughness: 0.35, metalness: 0.4 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.9, 5.0, 64), new THREE.MeshBasicMaterial({ color: 0xe10600 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; scene.add(ring);
  const cam = new THREE.PerspectiveCamera(32, 2, 0.1, 100); cam.position.set(6.5, 2.6, 6.5); cam.lookAt(0, 0.45, 0);
  const turn = new THREE.Group(); scene.add(turn);
  Object.assign(preview, { r, scene, cam, turn, canvas, keyLight: key, ring, floor });
  const frame = $('garagePreview');
  const sidebar = frame.parentElement;
  const expanded = $('expandedPreview');
  const fullscreen = $('previewFullscreen');
  function openPreview() {
    expanded.append(frame);
    fullscreen.textContent = 'Close preview';
    expanded.showModal();
    fullscreen.focus();
  }
  fullscreen.onclick = () => {
    if (expanded.open) expanded.close();
    else openPreview();
  };
  expanded.addEventListener('close', () => {
    sidebar.prepend(frame);
    fullscreen.textContent = 'Full screen';
    fullscreen.focus({ preventScroll: true });
  });
  let drag = null, moved = false;
  $('turntableToggle').onclick = event => {
    preview.hold = !preview.hold;
    event.currentTarget.textContent = preview.hold ? 'Rotate car' : 'Pause rotation';
  };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    drag = { start: e.clientX, y: e.clientY, last: e.clientX };
    moved = false;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    moved ||= Math.hypot(e.clientX - drag.start, e.clientY - drag.y) > 5;
    if (moved) turn.rotation.y += (e.clientX - drag.last) * 0.01;
    drag.last = e.clientX;
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; });
  canvas.addEventListener('click', () => {
    if (!moved && !expanded.open) openPreview();
  });
  const tick = () => {
    requestAnimationFrame(tick);
    if (!preview.active || document.hidden || $('menu').style.display === 'none') return;
    const w = canvas.clientWidth, h = canvas.clientHeight, pixelRatio = Math.min(devicePixelRatio, 2);
    if (!w || !h) return;
    if (w !== preview.width || h !== preview.height || pixelRatio !== r.getPixelRatio()) {
      preview.width = w;
      preview.height = h;
      r.setPixelRatio(pixelRatio);
      r.setSize(w, h, false);
      cam.aspect = w / h;
      cam.position.set(6.5, 2.6, 6.5).multiplyScalar(Math.max(expanded.open ? 0.95 : 1, 1.15 / cam.aspect));
      cam.lookAt(0, 0.45, 0);
      cam.updateProjectionMatrix();
    }
    if (drag === null && !preview.hold) turn.rotation.y += 0.0024;
    r.render(scene, cam);
  };
  tick();
}
// While a tile is picked, the preview shows the car wearing it (without changing the save).
function trialSave() {
  const info = pickInfo(garagePick);
  if (!info?.tryOn || info.equipped) return null;
  const s = structuredClone(save);
  info.tryOn(s);
  return s;
}
function updatePreviewCar() {
  if (!preview.turn) return;
  const trial = trialSave(), s = trial ?? save;
  $('previewBadge').hidden = !trial;
  const team = applyRewardAppearance(playerTeam(s), s);
  const { gear, gearStyles } = team;
  $('turntableToggle').hidden = !gear.turntable;
  if (!gear.turntable) {
    preview.hold = false;
    $('turntableToggle').textContent = 'Pause rotation';
  }
  preview.keyLight.color.set(gear.garage === 'nightshift' ? '#8aa2ff' : gear.garage === 'lights'
    ? ['#d8eeff', '#ffcb8c', '#cca7ff'][gearStyles.lights ?? 0] : '#ffffff');
  preview.ring.material.color.set(gear.turntable ? '#ffc36c' : '#e10600');
  preview.floor.material.color.set(gear.garage === 'nightshift' ? '#161536' : gear.turntable ? '#303741' : '#1b2230');
  const key = JSON.stringify(team);
  const l = REWARDS.find(item => item.id === gear.paint) ?? LIVERIES.find(item => item.id === s.design.id) ?? LIVERIES[0];
  $('previewName').innerHTML = `${CARS[s.car].name} <small>${l.name.toUpperCase()} · #${team.number} · ${(FINISHES[team.livery.finish]?.name ?? 'Carbon fibre').toUpperCase()}</small>`;
  if (preview.key === key) return;
  preview.key = key;
  preview.turn.clear();
  const car = buildCar(team, { compound: 'soft' });
  car.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  preview.turn.add(car);
}

// ---------- racing ----------
// URL options used for automated testing, e.g. ?autostart&autopilot&low&t=1&night
function testOverrides() {
  const q = new URLSearchParams(location.search), o = {};
  if (q.has('autopilot')) o.autopilot = true;
  if (q.has('low')) o.quality = 'low';
  if (q.has('night')) o.time = 'night';
  if (q.has('cam')) o.camera = q.get('cam');
  if (q.has('laps')) o.laps = +q.get('laps');
  if (q.has('ff')) o.ff = +q.get('ff');
  if (q.has('mode')) o.mode = q.get('mode');
  if (q.has('wet')) o.weather = 'rain';
  return o;
}
if (new URLSearchParams(location.search).has('t')) save.track = +new URLSearchParams(location.search).get('t');
let race = null;
function startRace() {
  if ({ ...save.settings, ...testOverrides() }.mode === 'championship') {
    if (!save.champ || save.champ.done) save.champ = { round: 0, pts: { YOU: 0, ...Object.fromEntries(DRIVERS.slice(0, 5).map((d) => [d.code, 0])) }, history: [], done: false };
    if (!save.champ.season) {
      save.season = (save.season ?? save.titles ?? 0) + 1;
      save.champ.season = save.season;
    }
    save.track = save.champ.round; persist();
  }
  $('menu').style.display = 'none';
  $('loading').classList.add('show');
  setTimeout(() => {
    try {
      race = new Race({
        container: $('raceRoot'), circuit: CIRCUITS[save.track], settings: { ...save.settings, ...testOverrides() }, save,
        onSave: persist, onFinish: finishRace, onQuit: quitRace,
      });
      $('raceRoot').classList.add('show');
      window.__race = race; // handy for debugging in the browser console
    } catch (err) {
      console.error(err); $('menu').style.display = ''; toast('Could not start the race: ' + err.message);
    } finally { $('loading').classList.remove('show'); }
  }, 50);
}
const CHAMP_POINTS = [25, 18, 15, 12, 10, 8];
function finishRace(res) {
  const id = CIRCUITS[save.track].id;
  const before = LIVERIES.filter((l) => isUnlocked(l, save)).map((l) => l.id);
  if (res.mode === 'timetrial') {
    const reward = res.newRecord ? 150 : 60;
    save.points += reward;
    if (res.bestLap && (!save.best[id] || res.bestLap < save.best[id])) save.best[id] = res.bestLap;
    save.newUnlocks = LIVERIES.filter((l) => isUnlocked(l, save) && !before.includes(l.id)).map((l) => l.name);
    const unlocks = recordRewardProgress(save, res, id);
    persist();
    return { reward, award: null, unlocks };
  }
  let award = res.mode === 'race' && res.position === 1 ? { type: 'medal', circuit: id } : null;
  let champBonus = 0;
  if (res.mode === 'championship' && save.champ && !save.champ.done) {
    const ch = save.champ, scored = {};
    res.classification.forEach((code, k) => { scored[code] = CHAMP_POINTS[k] ?? 0; ch.pts[code] = (ch.pts[code] || 0) + scored[code]; });
    ch.history.push(scored); ch.round++;
    if (ch.round >= 3) {
      ch.done = true;
      const place = standings(ch).findIndex((r) => r.code === 'YOU') + 1;
      champBonus = [800, 500, 300][place - 1] ?? 100;
      if (place === 1) {
        award = { type: 'trophy', season: ch.season, design: save.titles || 0 };
        save.titles = (save.titles || 0) + 1;
      }
    }
  }
  let reward = POINTS_FOR_POSITION[res.position - 1] ?? 100;
  if (save.settings.difficulty === 'pro') reward = Math.round(reward * 1.25);
  if (save.settings.difficulty === 'champion') reward = Math.round(reward * 1.6);
  reward += champBonus;
  save.points += reward; save.races++;
  if (res.position <= 3) save.podiums++;
  if (res.position === 1) { save.wins++; if (id === 'monaco') save.monacoWin = true; if (save.settings.difficulty === 'champion') save.championWin = true; }
  if (res.perfectStop) save.perfectDone = true;
  if (res.bestLap && (!save.best[id] || res.bestLap < save.best[id])) save.best[id] = res.bestLap;
  save.newUnlocks = LIVERIES.filter((l) => isUnlocked(l, save) && !before.includes(l.id)).map((l) => l.name);
  if (award) save.awards.push(award);
  const unlocks = recordRewardProgress(save, res, id);
  persist();
  return { reward, award, unlocks };
}
function quitRace(next) {
  race?.dispose(); race = null;
  $('raceRoot').classList.remove('show');
  if (next === 'restart' || next === 'next') return startRace();
  $('menu').style.display = '';
  render();
  if (next === 'collection') document.querySelector('[data-tab="collection"]').click();
  if (save.newUnlocks?.length) { toast(`🎨 New livery unlocked: ${save.newUnlocks.join(', ')}! See the Garage.`); save.newUnlocks = []; persist(); }
}
$('start').onclick = startRace;

initPreview();
render();
if (location.search.includes('autostart')) startRace();
