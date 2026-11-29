// Counts buzzwords in a job posting and shows the total in a banner at the top.
const BUZZWORDS = [
  'synergy', 'rockstar', 'ninja', 'guru', 'passionate', 'fast-paced',
  'dynamic', 'innovative', 'disruptive', 'self-starter', 'wear many hats',
  'world-class', 'cutting-edge', 'leverage', 'scalable', 'thought leader',
  'results-driven', 'team player', 'go-getter', 'move the needle'
];

function countBuzzwords(text) {
  const lower = text.toLowerCase();
  let total = 0;
  const found = [];
  for (const word of BUZZWORDS) {
    // Split on the word: the pieces minus one is how many times it appears.
    const n = lower.split(word).length - 1;
    if (n > 0) {
      total += n;
      found.push(word + ' ×' + n);
    }
  }
  return { total, found };
}

function showBanner() {
  // Some pages redraw themselves, so only add the banner once.
  if (document.querySelector('#buzzword-meter-banner')) return;
  const { total, found } = countBuzzwords(document.body.innerText);
  const banner = document.createElement('div');
  banner.id = 'buzzword-meter-banner';
  // textContent shows plain text, never HTML from the page.
  banner.textContent = total === 0
    ? 'Buzzword Meter: no buzzwords found.'
    : 'Buzzword Meter: ' + total + ' buzzwords (' + found.join(', ') + ')';
  document.body.prepend(banner);
}

showBanner();
