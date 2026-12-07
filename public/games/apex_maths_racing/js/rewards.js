// One item per slot can be equipped. Challenge unlocks are earned automatically.
const catalog = {
  Appearance: [
    ['rims', 'Anodised wheel rims', 'wheels', 900, 'Metallic rims.', ['Gold', 'Gunmetal', 'Red']],
    ['numbers', 'Custom race number kit', 'numbers', 1000, 'Restyle the number on your car.', ['Block', 'Outlined', 'Number plate']],
    ['halo', 'Tinted halo', 'halo', 1200, 'Change the cockpit frame finish.', ['Team colour', 'Brushed metal']],
    ['helmet', 'Custom helmet', 'helmet', 1250, 'Change your helmet and visor.', ['Team colours', 'White and blue', 'Gold and smoke']],
    ['uniform', 'Pit crew uniforms', 'crew', 1400, 'Dress your pit crew in team colours.', ['Team colours', 'Reversed colours']],
    ['wing', 'Carbon front wing', 'wing', 1500, 'Exposed carbon with painted endplates.'],
    ['lights', 'Garage lighting kit', 'garage', 1650, 'Change the lighting in the garage.', ['Cool white', 'Warm gold', 'Purple']],
    ['tail', 'Endurance tail lights', 'tail', 1800, 'Twin rain lights with a selectable flash pattern.', ['Pulse', 'Double flash']],
    ['carbon', 'Carbon-fibre finish', 'finish', 2000, 'Apply a carbon weave to any paint design.'],
    ['classic', 'Classic bodywork kit', 'body', 2200, 'Rounder sidepods and a taller rear wing.'],
    ['modern', 'Modern bodywork kit', 'body', 2600, 'Sculpted sidepods and a wider diffuser.'],
    ['turntable', 'Showroom turntable', 'turntable', 2800, 'Use a lit display platform and pause or rotate it.'],
    ['signature', 'Signature team package', 'signature', 3600, 'Match the helmet, crew and garage sign to your livery.'],
    ['silverstone', 'Silverstone paint pack', 'paint', 750, 'British racing green and cream.'],
    ['monaco', 'Monaco paint pack', 'paint', 750, 'Red and white with gold trim.'],
    ['monza', 'Monza paint pack', 'paint', 750, 'Italian tricolour with dark sidepods.'],
  ],
  Performance: [
    ['guns', 'Quick-release wheel guns', 'guns', 2200, 'Cut up to 0.35 seconds from a clean pit stop.'],
    ['brakes', 'Progressive brake package', 'brakes', 2600, 'Ramp in braking force smoothly.'],
    ['suspension', 'Kerb-friendly suspension', 'suspension', 2900, 'Lose less speed and grip on kerbs.'],
    ['downforce', 'High-downforce aero', 'aero', 3400, '+5% grip, −4% top speed.'],
    ['lowdrag', 'Low-drag aero', 'aero', 3400, '+4% top speed, −4% grip.'],
    ['tyres', 'Tyre management package', 'tyres', 3800, 'Reduce tyre wear by 12%.'],
    ['battery', 'ERS endurance battery', 'battery', 4200, 'Extend boost capacity by 25%.'],
    ['street', 'Street Circuit chassis', 'chassis', 5000, 'Quick turn-in and a lower top speed.'],
    ['speedway', 'Speedway chassis', 'chassis', 5500, 'Higher top speed with less cornering grip.'],
    ['works', 'Works Team chassis', 'chassis', 7500, 'Win a championship to buy this balanced chassis with a numbered plate.'],
  ],
  Challenges: [
    ['precision', 'Precision Gold livery', 'paint', 0, 'Answer correctly on the first try in three separate races.'],
    ['monaconight', 'Monaco Night livery', 'paint', 0, 'Finish a night race at Monaco without hitting a barrier.'],
    ['wet', 'Wet Weather Specialist livery', 'paint', 0, 'Win a wet race after fitting intermediate or wet tyres.'],
    ['kerbrims', 'Kerb Rider rims', 'wheels', 0, 'Set a time-trial lap at all three circuits.'],
    ['speedstripe', 'Monza Speed Stripe', 'paint', 0, 'Beat your Monza ghost by at least half a second.'],
    ['radio', 'Pit Wall Radio Pack', 'radio', 0, 'Answer correctly on the first try in five separate races.'],
    ['covers', 'Tyre Whisperer wheel covers', 'wheels', 0, 'Finish a race on hard tyres with at least 40% health.'],
    ['comeback', 'Comeback rear-wing graphic', 'graphic', 0, 'Start last and finish in the top three.'],
    ['cleanboard', 'Clean Sweep pit board', 'board', 0, 'Finish three consecutive standalone races without contact.'],
    ['nightshift', 'Night Shift garage theme', 'garage', 0, 'Finish a night race at each circuit.'],
    ['goldhalo', 'Champion’s Gold Halo', 'halo', 0, 'Win all three rounds of one championship season.'],
  ],
  Collection: [
    ['case', 'Champion’s Display Case', 'display', 3000, 'Win a championship to buy a lit case for your trophies and medals.'],
  ],
};

export const REWARDS = Object.entries(catalog).flatMap(([group, items]) =>
  items.map(([id, name, slot, price, description, styles]) => ({ group, id, name, slot, price, description, styles })));

const paints = {
  silverstone: ['#0c523a', '#f8e8b5', '#172326', 'classic'],
  monaco: ['#aa1027', '#f5f5f5', '#edb650', 'split'],
  monza: ['#24252c', '#d82735', '#50ba7b', 'checker'],
  precision: ['#211b22', '#f3c765', '#fff1c3', 'lightning'],
  monaconight: ['#131325', '#e748a2', '#34d0e8', 'neon'],
  wet: ['#11264e', '#51d5ee', '#eceffb', 'split'],
  speedstripe: ['#b72c1a', '#f5d68c', '#ffffff', 'lightning'],
};

export function rewardProgress(save) {
  const p = save.rewardProgress ?? {};
  return {
    precision: Math.min(3, p.mathRaces ?? 0) + ' / 3',
    radio: Math.min(5, p.mathRaces ?? 0) + ' / 5',
    kerbrims: ['monaco', 'monza', 'silverstone'].filter(id => save.ghosts?.[id]).length + ' / 3',
    cleanboard: Math.min(3, p.cleanStreak ?? 0) + ' / 3',
    nightshift: (p.nightTracks ?? []).length + ' / 3',
  };
}

export function rewardOwned(save, item) {
  return (item.price ? save.rewardPurchases : save.challengeRewards)?.includes(item.id) ?? false;
}

export function rewardLoadout(save) {
  const loadout = {};
  for (const item of REWARDS) {
    if (save.rewardEquipped?.[item.slot] === item.id && rewardOwned(save, item)) loadout[item.slot] = item.id;
  }
  return loadout;
}

export function equipReward(save, id) {
  const item = REWARDS.find(reward => reward.id === id);
  if (!item) return 'Reward unavailable.';
  if (!rewardOwned(save, item)) {
    if (!item.price) return 'Complete the challenge to unlock this reward.';
    if ((id === 'works' || id === 'case') && !save.titles) return 'Win a championship to unlock this purchase.';
    if (save.points < item.price) return 'You need more points for this reward.';
    save.rewardPurchases ??= [];
    save.rewardPurchases.push(id);
    save.points -= item.price;
  }
  save.rewardEquipped ??= {};
  if (save.rewardEquipped[item.slot] === id) delete save.rewardEquipped[item.slot];
  else save.rewardEquipped[item.slot] = id;
  return null;
}

export function applyRewardAppearance(team, save) {
  const gear = rewardLoadout(save);
  const styles = save.rewardStyles ?? {};
  const palette = paints[gear.paint];
  if (palette) {
    const [base, accent, stripe] = save.rewardPaintColours?.[gear.paint] ?? palette;
    const pattern = palette[3];
    team.livery = { ...team.livery, base, accent, stripe, pattern };
  }
  if (gear.finish) team.livery.finish = 'carbon';
  if (gear.helmet || gear.signature) team.helmet = [team.livery.accent, '#f2f6fb', '#d8a844'][styles.helmet ?? 0];
  team.gear = gear;
  team.gearStyles = styles;
  return team;
}

export function recordRewardProgress(save, result, circuit) {
  const p = save.rewardProgress ??= {};
  if (result.mode !== 'timetrial') {
    if (result.correct > 0) p.mathRaces = (p.mathRaces ?? 0) + 1;
    if (result.night) p.nightTracks = [...new Set([...(p.nightTracks ?? []), circuit])];
    if (result.mode === 'race') p.cleanStreak = result.clean ? (p.cleanStreak ?? 0) + 1 : 0;
  }
  const achieved = {
    precision: p.mathRaces >= 3,
    radio: p.mathRaces >= 5,
    monaconight: result.mode !== 'timetrial' && circuit === 'monaco' && result.night && result.noBarrier,
    wet: result.mode !== 'timetrial' && result.position === 1 && result.wet && result.fittedRainTyres,
    kerbrims: ['monaco', 'monza', 'silverstone'].every(id => save.ghosts?.[id]),
    speedstripe: circuit === 'monza' && result.ghostGain >= 0.5,
    covers: result.mode !== 'timetrial' && result.hardTyres && result.tyreHealth >= 0.4,
    comeback: result.mode !== 'timetrial' && result.startedLast && result.position <= 3,
    cleanboard: p.cleanStreak >= 3,
    nightshift: p.nightTracks?.length >= 3,
    goldhalo: result.mode === 'championship' && save.champ?.done && save.champ.history.length === 3 && save.champ.history.every(round => round.YOU === 25),
  };
  save.challengeRewards ??= [];
  const unlocked = REWARDS.filter(item => achieved[item.id] && !rewardOwned(save, item));
  save.challengeRewards.push(...unlocked.map(item => item.id));
  return unlocked.map(item => item.name);
}
export { paints as REWARD_PAINTS };
