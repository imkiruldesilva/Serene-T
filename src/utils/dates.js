export function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTomorrowIsoDate() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return toIsoDate(tomorrow);
}

export function getNextDayIsoDate(isoDate) {
  if (!isoDate) return getTomorrowIsoDate();
  const [y, m, d] = isoDate.split('-').map(Number);
  const next = new Date(y, m - 1, d + 1);
  return toIsoDate(next);
}

export function calculateDaysAndNights(arrivalIso, departureIso) {
  if (!arrivalIso || !departureIso) return { days: 0, nights: 0 };
  const [ay, am, ad] = arrivalIso.split('-').map(Number);
  const [dy, dm, dd] = departureIso.split('-').map(Number);
  const aUtc = Date.UTC(ay, am - 1, ad);
  const dUtc = Date.UTC(dy, dm - 1, dd);
  const diffDays = Math.round((dUtc - aUtc) / (24 * 60 * 60 * 1000));
  if (!Number.isFinite(diffDays) || diffDays <= 0) {
    return { days: 0, nights: 0 };
  }
  return { nights: diffDays, days: diffDays + 1 };
}

export function validateFutureTravelDates(arrivalIso, departureIso) {
  const tomorrowIso = getTomorrowIsoDate();
  if (!arrivalIso) {
    return 'Please select an arrival date.';
  }
  if (arrivalIso < tomorrowIso) {
    return 'Arrival date must be tomorrow or a future date. Past dates are disabled.';
  }
  if (!departureIso) {
    return 'Please select a departure date.';
  }
  if (departureIso <= arrivalIso) {
    return 'Departure date must be later than the arrival date.';
  }
  return '';
}
