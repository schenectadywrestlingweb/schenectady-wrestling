/** Conservative parser for public, explicitly reported off-season wrestling achievements. */
const OFFSEASON_SOURCE_RE = /(flowrestling\.org|flo[w]?restling|trackwrestling\.com|trackwrestling|usabracketing\.com|usa bracketing|ny-usaw\.org|new york usa wrestling|usawrestling\.org|usa wrestling|themat\.com|themat|cnywrestling\.com|cny wrestling|grapplergold\.com|grappler gold|newyorkwrestlingnews\.com|new york wrestling news|matscouts\.com|mat scouts|intermatwrestle\.com|intermat|dailygazette\.com|timesunion\.com)/i;
const OFFSEASON_EVENT_RE = /\b(fargo|freestyle|greco[\s-]?roman|northeast regional|super\s*32|journeymen|national duals|women['’]s duals|us open|age group nationals|state freestyle|state greco|summer nationals|junior nationals|16u|girls nationals|kids nationals|off[ -]?season)\b/i;

export function extractOffseasonPerformance(text, item = {}) {
  const sourceText = String(text || '');
  const sourceName = String(item.source || '') + ' ' + String(item.url || '');
  // Both an identified wrestling source and a specific off-season event/style are
  // required. This intentionally excludes ordinary varsity dual-meet stories.
  if (!OFFSEASON_EVENT_RE.test(sourceText) || !OFFSEASON_SOURCE_RE.test(sourceName)) return null;

  let style = 'Wrestling';
  if (/freestyle/i.test(sourceText)) style = 'Freestyle';
  else if (/greco[\s-]?roman|\bgreco\b/i.test(sourceText)) style = 'Greco-Roman';

  let event = '';
  const eventMatchers = [
    [/fargo/i, 'Fargo Nationals'],
    [/phil portuese/i, 'Phil Portuese Northeast Regional'],
    [/northeast regional/i, 'Northeast Regional'],
    [/super\s*32/i, 'Super 32'],
    [/journeymen/i, 'Journeymen event'],
    [/us\s*open/i, 'USA Wrestling US Open'],
    [/state freestyle/i, 'State Freestyle Championships'],
    [/state greco/i, 'State Greco-Roman Championships'],
    [/national duals|women['’]s duals/i, 'National Duals'],
    [/summer nationals/i, 'Summer Nationals'],
    [/junior nationals/i, 'Junior Nationals'],
    [/16u/i, '16U Nationals'],
    [/girls nationals/i, 'Girls Nationals'],
    [/kids nationals/i, 'Kids Nationals'],
    [/age group nationals/i, 'Age Group Nationals']
  ];
  for (const [re, label] of eventMatchers) {
    if (re.test(sourceText)) { event = label; break; }
  }
  if (!event) event = 'Off-season competition';

  // Only accept explicitly contextualized W-L records; never interpret random scores.
  const recordMatch = sourceText.match(/\b(?:went|finished|posted|compiled|record(?:ed)?|with a record of)\s+(\d{1,2})\s*[-–]\s*(\d{1,2})\b/i) ||
    sourceText.match(/\b(\d{1,2})\s*[-–]\s*(\d{1,2})\s+(?:record|overall)\b/i);

  let placement = '';
  const ordinal = sourceText.match(/\b(1st|2nd|3rd|[4-9]th|1[0-9]th)[ -]+(?:place|overall|finish(?:er)?)\b/i);
  const finishedOrdinal = sourceText.match(/\bfinished\s+(1st|2nd|3rd|[4-9]th|1[0-9]th)\b/i);
  if (ordinal || finishedOrdinal) placement = (ordinal || finishedOrdinal)[1].toUpperCase() + ' place';
  else if (/\b(champion|wins? (?:the )?(?:title|championship)|captures? (?:the )?(?:title|championship)|gold medal(?:ist)?)\b/i.test(sourceText)) placement = 'Champion';
  else if (/\ball[ -]?american\b/i.test(sourceText)) placement = 'All-American';
  else if (/\brunner[ -]?up|silver medal(?:ist)?\b/i.test(sourceText)) placement = 'Runner-up';
  else if (/\bbronze medal(?:ist)?\b/i.test(sourceText)) placement = 'Bronze medalist';

  const record = recordMatch ? `${recordMatch[1]}-${recordMatch[2]}` : '';
  if (!record && !placement) return null;
  return { style, event, record, placement };
}
