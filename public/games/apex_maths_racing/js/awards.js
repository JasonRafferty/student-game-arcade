const cups = [
  { bowl: 'M32 22h64v14c0 29-13 38-32 38S32 65 32 36Z', handles: 'M32 29H15c0 21 12 28 27 28m54-28h17c0 21-12 28-27 28', base: 'M40 92h48l6 13H34Z' },
  { bowl: 'M27 20h74L89 52c-4 15-15 22-25 22S43 67 39 52Z', handles: 'M29 25C4 16 11 55 43 59m56-34c25-9 18 30-14 34', base: 'M42 91h44v5h8v9H34v-9h8Z' },
  { bowl: 'M38 16h52v33L77 68l-13 7-13-7-13-19Z', handles: 'M37 26H20v20l25 16m46-36h17v20L83 62', base: 'M48 89h32l16 16H32Z' },
];
const trims = ['#edb34f', '#ebc98e', '#ed9856', '#ffe194'];

function trophy(design) {
  const cup = cups[design % cups.length];
  const trim = trims[design % trims.length];
  return `<svg viewBox="0 0 128 120" aria-hidden="true">
    <path d="${cup.handles}" fill="none" stroke="${trim}" stroke-width="5"/>
    <path d="M59 69h10v22H59z" fill="${trim}"/>
    <path d="${cup.bowl}" fill="${trim}" stroke="#ffe8ae" stroke-width="2"/>
    <path d="M44 30h40M46 36h23" stroke="#fff3cf" stroke-width="2" stroke-linecap="round"/>
    <path d="${cup.base}" fill="#30313b" stroke="${trim}" stroke-width="2"/>
    <path d="M54 96h20v5H54z" fill="${trim}"/>
  </svg>`;
}

function medal(circuit) {
  const ribbon = { silverstone: '#426be1', monaco: '#cf394f', monza: '#318966' }[circuit] ?? '#426be1';
  return `<svg viewBox="0 0 128 120" aria-hidden="true">
    <path d="M34 14h20l22 51H55Zm60 0H74L52 65h21Z" fill="${ribbon}"/>
    <circle cx="64" cy="79" r="26" fill="#efba5b" stroke="#ffe5a1" stroke-width="3"/>
    <circle cx="64" cy="79" r="20" fill="none" stroke="#986218" stroke-width="1.5"/>
    <text x="64" y="88" text-anchor="middle" fill="#593809" font-size="24" font-weight="900">1</text>
  </svg>`;
}

export function renderAwards(awards, circuits) {
  const recent = awards.slice().reverse();
  const trophies = recent.filter(award => award.type === 'trophy');
  const medals = recent.filter(award => award.type === 'medal');
  return `<h3>Championship trophies</h3>
    ${trophies.length ? `<div class="award-shelf">${trophies.map(award => `
      <article class="card award-card">${trophy(award.design)}
        <h3>World Champion</h3><p class="small">Season ${award.season}</p>
      </article>`).join('')}</div>` : '<p class="muted">Finish first in the World Championship to earn a trophy.</p>'}
    <h3>Race medals</h3>
    ${medals.length ? `<div class="award-shelf">${medals.map(award => `
      <article class="card award-card">${medal(award.circuit)}
        <h3>${circuits.find(circuit => circuit.id === award.circuit)?.name ?? 'Race winner'}</h3>
        <p class="small">First place</p>
      </article>`).join('')}</div>` : '<p class="muted">Win a standalone race to earn a medal.</p>'}`;
}
