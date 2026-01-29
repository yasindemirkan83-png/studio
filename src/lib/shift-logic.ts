export type ShiftType = 'gunduz' | 'gece' | 'izin';

const REFERENCE_DATE = Date.UTC(2026, 0, 1); // 1 Ocak 2026

const SHIFT_PATTERN: ShiftType[][] = [
  ['gece', 'izin', 'izin', 'gunduz'], // 1 Ocak
  ['izin', 'izin', 'gunduz', 'gece'], // 2 Ocak
  ['izin', 'gunduz', 'gece', 'izin'], // 3 Ocak
  ['gunduz', 'gece', 'izin', 'izin'], // 4 Ocak
];

export function getShiftForDate(date: Date): ShiftType[] {
  const targetDateUTC = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayDifference = Math.floor((targetDateUTC - REFERENCE_DATE) / 86400000) % 4;
  const patternIndex = (dayDifference + 4) % 4; // Handles dates before reference
  return SHIFT_PATTERN[patternIndex];
}

export function getTodayShiftInfo(): { day: string; night: string } {
    const today = new Date();
    const shifts = getShiftForDate(today);
    const dayShifts: string[] = [];
    const nightShifts: string[] = [];

    shifts.forEach((shift, index) => {
        if (shift === 'gunduz') {
            dayShifts.push(`${index + 1}. Vardiya`);
        }
        if (shift === 'gece') {
            nightShifts.push(`${index + 1}. Vardiya`);
        }
    });

    return {
        day: dayShifts.join(', ') || '-',
        night: nightShifts.join(', ') || '-',
    };
}

export function getMonthSummary(year: number, month: number, shiftGroup: number) {
  const summary = { gunduz: 0, gece: 0, izin: 0 };
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    const dayShifts = getShiftForDate(date);
    const shiftForGroup = dayShifts[shiftGroup - 1];

    if (shiftForGroup === 'gunduz') summary.gunduz++;
    else if (shiftForGroup === 'gece') summary.gece++;
    else summary.izin++;
  }
  return summary;
}
