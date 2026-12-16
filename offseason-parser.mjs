/**
 * Conservative parser for public, explicitly reported off-season wrestling results.
 * A source-reported record is retained as a citation-backed line; it is only
 * classed as an event record when the text explicitly ties it to that event.
 */
const OFFSEASON_SOURCE_RE = /(flowrestling\.org|flo[w]?restling|trackwrestling\.com|trackwrestling|usabracketing\.com|usa bracketing|ny-usaw\.org|new york usa wrestling|usawrestling\.org|usa wrestling|themat\.com|themat|cnywrestling\.com|cny wrestling|grapplergold\.com|grappler gold|newyorkwrestlingnews\.com|new york wrestling news|matscouts\.com|mat scouts|intermatwrestle\.com|intermat|dailygazette\.com|timesunion\.com)/i;
const OFFSEASON_EVENT_RE = /\b(fargo|freestyle|greco[\s-]?roman|northeast regional|super\s*32|journeymen|national duals|women['’]s duals|us open|age group nationals|state freestyle|state greco|summer nationals|junior nationals|16u|girls nationals|kids nationals|off[ -]?season|nhsca|folkstyle nationals|girls folkstyle nationals|empire nationals|freak show|tulsa nationals|mawa|east coast classic|usa wrestling nationals|world team trials|pan[ -]?american|national freestyle|national greco)\b/i;

const EVENT_MATCHERS = [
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
  [/age group nationals/i, 'Age Group Nationals'],
  [/nhsca/i, 'NHSCA Nationals'],
  [/folkstyle nationals/i, 'Folkstyle Nationals'],
  [/empire nationals/i, 'Empire Nationals'],
  [/freak show/i, 'Freak Show'],
  [/tulsa nationals/i, 'Tulsa Nationals'],
  [/\bmawa\b/i, 'MAWA Championships'],
  [/east coast classic/i, 'East Coast Classic'],
  [/world team trials/i, 'USA Wrestling World Team Trials'],
  [/pan[ -]?american/i, 'Pan-American Championships'],
  [/national freestyle/i, 'National Freestyle Championships'],
  [/national greco/i, 'National Greco-Roman Championships']
];

function dateYear(item, text) {
  const date = Date.parse(String(item?.date || ''));
  if (Number.isFinite(date)) return new Date(date).getFullYear();
  const year = String(text || '').match(/\b(20\d{2})\b/);
  return year ? Number(year[1]) : null;
}

export function extractOffseasonPerformance(text, item = {}) {
  const sourceText = String(text || '');
  const sourceName = String(item.source || '') + ' ' + String(item.url || '');
  // Girls freestyle can be an in-season competition. This parser only populates
  // the off-season report feed, so explicitly in-season freestyle must not land here.
  if (/\bin[ -]?season\b/i.test(sourceText) && /\bfreestyle\b/i.test(sourceText) && /\b(girls|girl|women|woman|female)\b/i.test(sourceText)) return null;
  // Both an identified wrestling source and a specific off-season event/style are required.
  if (!OFFSEASON_EVENT_RE.test(sourceText) || !OFFSEASON_SOURCE_RE.test(sourceName)) return null;

  let style = 'Wrestling';
  if (/freestyle/i.test(sourceText)) style = 'Freestyle';
  else if (/greco[\s-]?roman|\bgreco\b/i.test(sourceText)) style = 'Greco-Roman';
  else if (/folkstyle/i.test(sourceText)) style = 'Folkstyle';

  let event = '';
  for (const [re, label] of EVENT_MATCHERS) {
    if (re.test(sourceText)) { event = label; break; }
  }
  if (!event) event = 'Off-season competition';

  // Only accept explicitly contextualized W-L records; never interpret random scores.
  const recordMatch = sourceText.match(/\b(?:went|finished|posted|compiled|record(?:ed)?|with a record of)\s+(\d{1,2})\s*[-–]\s*(\d{1,2})\b/i) ||
    sourceText.match(/\b(\d{1,2})\s*[-–]\s*(\d{1,2})\s+(?:record|overall)\b/i);

  let placement = '';
  const ordinal = sourceText.match(/\b(1st|2nd|3rd|[4-9]th|1[0-9]th)[ -]+(?:place|overall|finish(?:er)?)\b/i);
  const finishedOrdinal = sourceText.match(/\bfinished\s+(1st|2nd|3rd|[4-9]th|1[0-9]th)\b/i);
  if (ordinal || finishedOrdinal) placement = (ordinal || finishedOrdinal)[1].toLowerCase() + ' place';
  else if (/\b(champion|wins? (?:the )?(?:title|championship)|captures? (?:the )?(?:title|championship)|gold medal(?:ist)?)\b/i.test(sourceText)) placement = 'Champion';
  else if (/\ball[ -]?american\b/i.test(sourceText)) placement = 'All-American';
  else if (/\brunner[ -]?up|silver medal(?:ist)?\b/i.test(sourceText)) placement = 'Runner-up';
  else if (/\bbronze medal(?:ist)?\b/i.test(sourceText)) placement = 'Bronze medalist';

  const record = recordMatch ? `${recordMatch[1]}-${recordMatch[2]}` : '';
  if (!record && !placement) return null;

  const wins = recordMatch ? Number(recordMatch[1]) : null;
  const losses = recordMatch ? Number(recordMatch[2]) : null;
  // Avoid summing a season-to-date record as though it were an individual event.
  const eventRecordPattern = /\b(?:at|in|during)\s+(?:the\s+)?(?:20\d{2}\s+)?(?:fargo|northeast regional|super\s*32|journeymen|us\s*open|state freestyle|state greco|national duals|nhsca|folkstyle nationals|empire nationals|freak show|tulsa nationals|mawa|east coast classic|summer nationals|junior nationals|16u|girls nationals|kids nationals|age group nationals)\b/i;
  const recordScope = recordMatch && eventRecordPattern.test(sourceText) ? 'event' : (recordMatch ? 'reported' : 'none');

  const ageMatch = sourceText.match(/\b(10u|12u|14u|15u|16u|17u|18u|u\s*15|u\s*16|u\s*17|u\s*20|u\s*23|junior|cadet|schoolboy|schoolgirl|senior)\b/i);
  const weightMatch = sourceText.match(/\b(\d{2,3})\s*(?:lb|lbs|pounds?)\b/i) || sourceText.match(/\b(\d{2,3})[- ]pound\b/i);
  const achievementType = /all[ -]?american/i.test(placement) ? 'All-American' : /champion|runner-up|medal|place/i.test(placement) ? 'Placement' : (placement ? 'Achievement' : 'Record');

  return {
    competitionPeriod: 'off-season',
    style,
    event,
    record,
    wins,
    losses,
    matches: recordMatch ? wins + losses : null,
    recordScope,
    placement,
    achievementType,
    ageGroup: ageMatch ? ageMatch[1].replace(/\s+/g, '').toUpperCase() : '',
    weightClass: weightMatch ? `${weightMatch[1]} lbs` : '',
    year: dateYear(item, sourceText)
  };
}
