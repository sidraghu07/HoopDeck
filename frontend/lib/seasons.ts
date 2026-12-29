const NBA_ROLLOVER_MONTH = 10;
const NBA_ROLLOVER_DAY = 27;
const WNBA_FIRST_MONTH = 5;

export function currentNbaStartYear(today: Date = new Date()): number {
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const rolled =
    month > NBA_ROLLOVER_MONTH || (month === NBA_ROLLOVER_MONTH && day >= NBA_ROLLOVER_DAY);
  return rolled ? today.getFullYear() : today.getFullYear() - 1;
}

export function nbaSeasonLabel(startYear: number): string {
  return `${startYear}-${String((startYear + 1) % 100).padStart(2, "0")}`;
}

export function currentNbaSeason(today: Date = new Date()): string {
  return nbaSeasonLabel(currentNbaStartYear(today));
}

export function currentWnbaYear(today: Date = new Date()): number {
  return today.getMonth() + 1 >= WNBA_FIRST_MONTH ? today.getFullYear() : today.getFullYear() - 1;
}

export function currentWnbaSeason(today: Date = new Date()): string {
  return String(currentWnbaYear(today));
}
