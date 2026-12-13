/** Public CNY Wrestling athlete-history parser shared by Netlify and scheduled sync. */
function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function stripTags(html) { return decodeEntities(String(html || '').replace(/<[^>]+>/g, ' ')); }
function dedupeBouts(bouts) {
  const seen = new Set();
  return bouts.filter((bout) => {
    const key = [bout.date, bout.weight, bout.result, bout.school, bout.opponent, bout.method, bout.score, bout.event]
      .map((v) => String(v || '').toLowerCase().trim()).join('|');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function parseCareerMatches(html) {
  const source = String(html || '');
  const headings = [];
  const headingRe = /(\d{4}[-–]\d{2}\s+Season[^<\n]*)/gi;
  let match;
  while ((match = headingRe.exec(source)) !== null) {
    headings.push({ title: stripTags(match[1]), index: match.index });
  }

  const seasons = [];
  for (let i = 0; i < headings.length; i++) {
    const chunk = source.slice(headings[i].index, i + 1 < headings.length ? headings[i + 1].index : source.length);
    const bouts = [];
    const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
    let row;
    while ((row = rowRe.exec(chunk)) !== null) {
      const cells = [];
      const tdRe = /<td\b[^>]*>([\s\S]*?)<\/td>/gi;
      let cell;
      while ((cell = tdRe.exec(row[1])) !== null) cells.push(stripTags(cell[1]));
      if (cells.length < 7 || !/^\d{1,2}\/\d{1,2}\/\d{2,4}/.test(cells[0] || '')) continue;
      const rawResult = String(cells[2] || '').trim();
      const result = /^w\b/i.test(rawResult) ? 'W' : (/^l\b/i.test(rawResult) ? 'L' : '');
      if (!result) continue;
      bouts.push({
        date: cells[0],
        weight: cells[1] || '',
        result,
        school: cells[3] || '',
        opponent: cells[4] || '',
        method: (cells[5] || '').toUpperCase(),
        score: cells[6] || '',
        event: cells.length > 7 ? cells[cells.length - 1] : ''
      });
    }
    const cleanBouts = dedupeBouts(bouts);
    if (!cleanBouts.length) continue;
    seasons.push({
      seasonLabel: headings[i].title.replace(/\s+/g, ' ').trim(),
      wins: cleanBouts.filter((bout) => bout.result === 'W').length,
      losses: cleanBouts.filter((bout) => bout.result === 'L').length,
      bouts: cleanBouts
    });
  }
  return seasons;
}
