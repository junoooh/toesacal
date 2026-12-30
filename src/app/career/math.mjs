/** @param {number[]} row */
export function compareJob(row) {
  const [salary, hours, days, commute, bonus, benefits, cost, remote] = row;
  const time = days * hours + ((days - remote) * commute) / 60;
  const extras = bonus + benefits - cost;
  const value = (salary + extras) * 10000;
  return { time, extras, value, hourly: value / time };
}
export function breakEven(current, offer) {
  return Math.max(
    0,
    Math.ceil((current.hourly * offer.time) / 10000 - offer.extras - 1e-9),
  );
}
export function scores(groups) {
  return groups.map((values) =>
    Math.round((values.reduce((a, b) => a + b, 0) * 50) / values.length),
  );
}
