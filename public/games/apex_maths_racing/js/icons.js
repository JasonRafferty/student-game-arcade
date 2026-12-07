// Line icons for the garage, drawn on a 24×24 grid. They use currentColor, so CSS sets the colour.
const P = {
  // car parts
  rims: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="2.6"/><path d="M12 9.4V3.5M14.5 11.2l5.6-1.8M13.5 14.1l3.5 4.8M10.5 14.1l-3.5 4.8M9.5 11.2l-5.6-1.8"/>',
  numbers: '<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="M6.5 9h4.5l-3.2 7M13 9.5c.6-.6 1.4-1 2.3-1 1.5 0 2.5.9 2.5 2.2 0 1.6-1.6 2.7-4.6 5.3h4.8"/>',
  halo: '<path d="M3.5 19c0-8 3.8-12 8.5-12s8.5 4 8.5 12"/><path d="M12 7v13"/><path d="M6.5 15.5c1.5-1 3.4-1.5 5.5-1.5s4 .5 5.5 1.5"/><path d="M2 20.5h20"/>',
  helmet: '<path d="M3.5 15.5C3.5 9 7.4 4.5 13 4.5c4.6 0 7.5 3.3 7.5 7.8v3.2H3.5z"/><path d="M9.5 15.5v-3.2c0-1 .8-1.8 1.8-1.8h9.2"/><path d="M3.5 15.5 5 19.5h9l1.5-4"/>',
  uniform: '<path d="M8.5 3.5 3 6.5l2 4.5 2.5-1V20.5h9V10l2.5 1 2-4.5-5.5-3"/><path d="M8.5 3.5c.6 1.7 1.9 2.6 3.5 2.6s2.9-.9 3.5-2.6"/>',
  wing: '<path d="M2.5 9.5h19M4 13.5h16M6 17h12"/><path d="M2.5 6.5v11M21.5 6.5v11"/><path d="M12 9.5V5"/>',
  lights: '<path d="M12 2.5v3.5"/><path d="M6.5 13a5.5 5.5 0 0 1 11 0z"/><path d="M12 16.5v1.5M7 16l-1.5 2M17 16l1.5 2M4 13H2.5M21.5 13H20"/>',
  tail: '<rect x="7" y="9" width="10" height="7" rx="1.5"/><path d="M12 12.5h.01"/><path d="M4.5 6.5 3 5M19.5 6.5 21 5M2.5 12.5H1M23 12.5h-1.5M12 4.5V3"/><path d="M9 20h6"/>',
  carbon: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 10 10 3.5M3.5 17 17 3.5M7 20.5 20.5 7M14 20.5l6.5-6.5"/><path d="M8 8l2.5 2.5M13 13l2.5 2.5M13 8l-2.5 2.5"/>',
  classic: '<path d="M1.5 15.5h21"/><path d="M3 15.5c.5-2.5 2-3.5 4.5-3.5l2-3h5.5l1.5 3h3.5c1.5 0 2.5 1 2.5 3.5"/><path d="M19 12V7.5h3"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/>',
  modern: '<path d="M1.5 16h21"/><path d="M2.5 16c1-2 3-3 6-3.2l2-2.8h4l1.8 2.8 4.2.7c.9.3 1.5 1.3 1.5 2.5"/><path d="M19.5 12.5 21 8h1.5"/><path d="M8 13l7.5.2"/><circle cx="6.5" cy="17.5" r="2.3"/><circle cx="18" cy="17.5" r="2.3"/>',
  turntable: '<ellipse cx="12" cy="15" rx="9.5" ry="3.5"/><path d="M2.5 15v2c0 1.9 4.3 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-2"/><path d="M8.5 6.5a5 5 0 0 1 8 1.5M16.5 5.5v2.5H14"/>',
  signature: '<path d="M3 17c2-4 3.5-6 4.5-6 1.5 0-1 6 .5 6s3-5 4.5-5-0.5 4 1 4c1 0 1.7-1 2.5-2"/><path d="M15 9.5 19.5 5l1.5 1.5-4.5 4.5-2 .5z"/><path d="M3 20.5h18"/>',
  // performance
  guns: '<path d="M3.5 8.5h11v5h-11z"/><path d="M14.5 10h3.5M18 9v3"/><path d="M7 13.5 5.5 20h4l1-6.5"/><path d="M20.5 7.5l1.5-1.5M20.5 13.5l1.5 1.5M21 10.5h1.5"/>',
  brakes: '<circle cx="11" cy="12" r="8.5"/><circle cx="11" cy="12" r="2.5"/><path d="M11 6v.01M16 9v.01M16 15v.01M11 18v.01M6 15v.01M6 9v.01"/><path d="M17 5.5c2.6 1.4 4.5 3.7 4.5 6.5s-1.9 5.1-4.5 6.5"/>',
  suspension: '<path d="M12 2.5v3M12 18.5v3"/><path d="M12 5.5 17 7l-10 2 10 2-10 2 10 2-10 2 5 1.5"/>',
  downforce: '<path d="M3 6.5h18"/><path d="M5 6.5c0 2 3 3 7 3s7-1 7-3"/><path d="M7 12.5v6M12 13v7M17 12.5v6M5 16.5l2 2.5 2-2.5M10 18l2 2.5 2-2.5M15 16.5l2 2.5 2-2.5"/>',
  lowdrag: '<path d="M2.5 8.5h11a3 3 0 1 0-3-3"/><path d="M2.5 13h16a3 3 0 1 1-3 3"/><path d="M2.5 17.5h6"/>',
  tyres: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  battery: '<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M19.5 10.5h2v3h-2"/><path d="M11.5 8.5 8 12.5h3.5L10 15.5l4-4.5h-3.5z"/>',
  street: '<path d="M2.5 21h19"/><path d="M4 21V9.5l5-2.5V21M9 21V4.5h6V21M15 21v-9h5v9"/><path d="M11.5 8h1M11.5 11h1M11.5 14h1M6 12h.01M6 15h.01M17.5 15h.01"/>',
  speedway: '<rect x="2.5" y="6" width="19" height="12" rx="6"/><rect x="7" y="10" width="10" height="4" rx="2"/><path d="M12 6v4"/>',
  works: '<path d="M2.5 21V11l5 3v-3l5 3v-3l5 3V4.5h4V21z"/><path d="M6 17.5h2M10.5 17.5h2M15 17.5h2"/>',
  // challenges
  kerbrims: '<circle cx="12" cy="10" r="7"/><circle cx="12" cy="10" r="2"/><path d="M12 8V3M14 10h5M12 12v5M10 10H5"/><path d="M2 21l3-3h4l-3 3h4l3-3h4l-3 3h4l3-3"/>',
  radio: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4" height="6" rx="1.5"/><rect x="17.5" y="13.5" width="4" height="6" rx="1.5"/><path d="M19.5 19.5c0 1.2-1.5 2-4 2h-2"/>',
  covers: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6.5"/><path d="M8 9.5a5 5 0 0 1 6.5-2"/><circle cx="12" cy="12" r="1.2"/>',
  comeback: '<path d="M2.5 19.5 9 13l4 4 8.5-9.5"/><path d="M15.5 7.5h6v6"/>',
  cleanboard: '<rect x="4" y="3" width="16" height="11" rx="1.5"/><path d="M12 14v7.5M8.5 21.5h7"/><path d="M8 8.5l2.5 2.5L16 6"/>',
  nightshift: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/>',
  goldhalo: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z"/><path d="M5 21h14"/>',
  case: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4v1.5a3 3 0 0 0 3.6 3M16.5 6H20v1.5a3 3 0 0 1-3.6 3"/><path d="M12 13.5V17M8 21h8l-.8-4H8.8z"/>',
  // team upgrades
  engine: '<rect x="5" y="8" width="11" height="9" rx="1.5"/><path d="M8 8V5.5h5V8M16 11h3l2-2v7l-2-2h-3M5 12H2.5M2.5 10v4"/><path d="M10.5 10.5 9 13h2.5l-1.5 2.5"/>',
  crew: '<circle cx="12" cy="6" r="3"/><path d="M5.5 21v-3.5A4.5 4.5 0 0 1 10 13h4a4.5 4.5 0 0 1 4.5 4.5V21"/><path d="M9 6h6M12 13v4"/>',
  // small inline icons
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 1.5-2.2-.6-1.4.3-2.8 1.8-2.8H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><path d="M7.5 11h.01M10 7h.01M14.5 7h.01"/>',
  bolt: '<path d="M13 2.5 4.5 13.5H12L11 21.5l8.5-11H12z"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  tap: '<path d="M9 11V4.5a1.75 1.75 0 0 1 3.5 0V10l4.3.8a2.5 2.5 0 0 1 2 2.9l-1 5.3a2 2 0 0 1-2 1.5H11a2 2 0 0 1-1.6-.8L5.3 14a1.6 1.6 0 0 1 2.4-2z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
};

export function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] ?? P.sparkle}</svg>`;
}
