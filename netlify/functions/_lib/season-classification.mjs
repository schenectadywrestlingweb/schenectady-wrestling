/**
 * Competition-period classification for Patriots year-round wrestling records.
 * Girls freestyle has two distinct buckets: in-season and off-season.
 * Legacy v4.2 ledger rows are interpreted as off-season to preserve their meaning.
 */
export const COMPETITION_PERIODS = Object.freeze({
  IN_SEASON: 'in-season',
  OFF_SEASON: 'off-season'
});

export function normalizeCompetitionPeriod({ division, style, competitionPeriod } = {}) {
  const raw = competitionPeriod == null || competitionPeriod === ''
    ? COMPETITION_PERIODS.OFF_SEASON
    : String(competitionPeriod).trim().toLowerCase();

  if (raw !== COMPETITION_PERIODS.IN_SEASON && raw !== COMPETITION_PERIODS.OFF_SEASON) return null;
  if (raw === COMPETITION_PERIODS.IN_SEASON && !(division === 'Girls Co-Op' && style === 'Freestyle')) return null;
  return raw;
}

export function getCompetitionPeriod(item) {
  return item && item.competitionPeriod === COMPETITION_PERIODS.IN_SEASON
    ? COMPETITION_PERIODS.IN_SEASON
    : COMPETITION_PERIODS.OFF_SEASON;
}

export function isGirlsFreestyle(item) {
  return Boolean(item && item.division === 'Girls Co-Op' && item.style === 'Freestyle');
}

export function getCompetitionPeriodLabel(item) {
  if (isGirlsFreestyle(item)) {
    return getCompetitionPeriod(item) === COMPETITION_PERIODS.IN_SEASON
      ? 'Girls In-Season Freestyle'
      : 'Girls Off-Season Freestyle';
  }
  return 'Off-Season';
}

export function splitGirlsFreestyleRecords(entries) {
  const rows = Array.isArray(entries) ? entries : [];
  return {
    inSeason: rows.filter((item) => isGirlsFreestyle(item) && getCompetitionPeriod(item) === COMPETITION_PERIODS.IN_SEASON),
    offSeason: rows.filter((item) => isGirlsFreestyle(item) && getCompetitionPeriod(item) === COMPETITION_PERIODS.OFF_SEASON)
  };
}
