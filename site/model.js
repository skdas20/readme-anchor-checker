const asText = (value) => value.replace(/[\\`*_{}\[\]()!<>|\p{Cc}]/gu, (char) => /\p{Cc}/u.test(char) ? ' ' : '\\' + char);

export function analyze([source]) {
  const headings = new Set();
  const links = [];
  let fence;
  for (const [index, line] of source.split(/\r?\n/).entries()) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
      continue;
    }
    if (fence) continue;
    const heading = line.match(/^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/);
    if (heading) {
      const base = heading[1].toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu,'').trim().replace(/\s+/g,'-');
      if (base) {
        let slug = base;
        for (let suffix=1; headings.has(slug); suffix++) slug = base + '-' + suffix;
        headings.add(slug);
      }
    }
    for (const link of line.matchAll(/\[[^\]]*\]\(\s*#([^\s)]+)\s*\)/g)) {
      let value = link[1];
      try { value = decodeURIComponent(value); } catch {}
      links.push({value, line:index+1});
    }
  }
  const missing = links.filter(({value}) => !headings.has(value));
  return ['# README anchor report','',`Checked ${links.length} same-page links; ${missing.length} missing.`,'',
    ...missing.map(({value,line}) => `- Line ${line}: #${asText(value)}`),'','## Recognized headings','',
    ...Array.from(headings, (heading) => '- #' + asText(heading)),''].join('\n');
}
