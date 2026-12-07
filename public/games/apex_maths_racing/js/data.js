// Fictional teams, cars and drivers.
export const TEAMS = [
  { code: 'CMT', name: 'Comet Racing', number: 7, livery: { base: '#d6202e', accent: '#ffffff', stripe: '#141414' }, helmet: '#f6d21c' },
  { code: 'VTX', name: 'Vortex GP', number: 22, livery: { base: '#0e2a47', accent: '#2ad4f0', stripe: '#0a0a0a' }, helmet: '#2ad4f0', tcam: 0x111111 },
  { code: 'TMP', name: 'Tempest F1', number: 1, livery: { base: '#121212', accent: '#e8b13c', stripe: '#e8b13c' }, helmet: '#e8b13c' },
  { code: 'NVA', name: 'Nova Motorsport', number: 63, livery: { base: '#c9ced3', accent: '#00a19b', stripe: '#1a1d21' }, helmet: '#ffffff' },
  { code: 'BLZ', name: 'Blaze Racing', number: 4, livery: { base: '#ff7a00', accent: '#1d4fd8', stripe: '#0d1a3a' }, helmet: '#ff7a00' },
  { code: 'EMR', name: 'Emerald Team', number: 14, livery: { base: '#05603f', accent: '#c7f400', stripe: '#033322' }, helmet: '#c7f400' },
  { code: 'VLT', name: 'Volt Speed', number: 31, livery: { base: '#f4f6fb', accent: '#1557ff', stripe: '#e3262e' }, helmet: '#1557ff' },
];

// Player cars (index into TEAMS for the livery).
export const CARS = [
  { name: 'Comet SF-1', team: 0, vmax: 87, grip: 1.0, price: 0, blurb: 'Balanced and friendly. Great for learning the lines.' },
  { name: 'Vortex V-22', team: 1, vmax: 89.5, grip: 1.03, price: 500, blurb: 'More downforce for faster corners.' },
  { name: 'Tempest T-1', team: 2, vmax: 92, grip: 1.06, price: 1200, blurb: 'Championship-winning pace on every track.' },
  { name: 'Nova N-63', team: 3, vmax: 93, grip: 1.09, price: 4000, blurb: 'Glued to the road. The best car yet for twisty tracks like Monaco.' },
  { name: 'Blaze B-4', team: 4, vmax: 95.5, grip: 1.06, price: 8000, blurb: 'A rocket on the straights. Built for Monza.' },
  { name: 'Volt VX-31', team: 6, vmax: 95, grip: 1.11, price: 15000, blurb: 'The ultimate car: huge grip and huge speed. Only for true champions.' },
];

export const DRIVERS = [
  { name: 'Lewis Hamilton', code: 'HAM' }, { name: 'Max Verstappen', code: 'VER' }, { name: 'Fernando Alonso', code: 'ALO' },
  { name: 'Lando Norris', code: 'NOR' }, { name: 'Charles Leclerc', code: 'LEC' }, { name: 'George Russell', code: 'RUS' },
];

// Each rival's driving style, so they don't all drive the same line.
// lineScale: how much of the track width they use (1 = the full racing line, lower = tidier, more central)
// inside: metres they lean towards the inside of corners (negative = they swing wide)
// brake: braking strength (above 1 = brakes later)  ·  wander: how much their line drifts lap to lap (m)
// mistakes: how often they run wide  ·  risk, defence, tyreCare, consistency: racecraft
// paceBonus: extra pace on top of the difficulty level (capped so the car never beats the ideal lap)
export const DRIVER_STYLES = {
  HAM: { desc: 'Seven-time world champion. Quick every lap, hardly ever makes a mistake and never gives up a place easily. Beat him and you’ve really earned it.', label: 'The benchmark', toughest: true, paceBonus: 0.05, lineScale: 1.0, inside: 0.5, brake: 1.08, wander: 0.25, mistakes: 0.25, risk: 0.8, defence: 0.9, tyreCare: 1.15, consistency: 0.008 },
  VER: { desc: 'Brakes later than anyone and dives down the inside.', label: 'Late braker', lineScale: 0.95, inside: 1.9, brake: 1.12, wander: 0.6, mistakes: 1.3, risk: 0.95, defence: 0.6, tyreCare: 0.88, consistency: 0.03 },
  ALO: { desc: 'Hard to pass: covers the inside before every corner.', label: 'Defender', lineScale: 0.75, inside: 0.4, brake: 1.0, wander: 0.35, mistakes: 0.6, risk: 0.5, defence: 0.95, tyreCare: 1.05, consistency: 0.015 },
  NOR: { desc: 'Takes wide, flowing lines and looks after his tyres.', label: 'Smooth & wide', lineScale: 1.0, inside: -1.6, brake: 0.96, wander: 0.3, mistakes: 0.5, risk: 0.6, defence: 0.75, tyreCare: 1.1, consistency: 0.012 },
  LEC: { desc: 'Hugs the inside of every corner.', label: 'Inside hugger', lineScale: 0.55, inside: 1.6, brake: 1.03, wander: 0.45, mistakes: 0.8, risk: 0.75, defence: 0.6, tyreCare: 1.0, consistency: 0.018 },
  RUS: { desc: 'A solid all-round racer.', label: 'All-rounder', lineScale: 0.9, inside: 0.3, brake: 1.0, wander: 0.5, mistakes: 1.0, risk: 0.7, defence: 0.7, tyreCare: 1.0, consistency: 0.02 },
};

export const DIFFICULTY = {
  rookie: { label: 'Rookie', pace: 0.86, vmax: 82.5, desc: 'Gentle rivals' },
  pro: { label: 'Pro', pace: 0.93, vmax: 86.5, desc: 'A real fight' },
  champion: { label: 'Champion', pace: 0.985, vmax: 90.5, desc: 'Flat out' },
};

export const POINTS_FOR_POSITION = [500, 400, 320, 250, 200, 150];
