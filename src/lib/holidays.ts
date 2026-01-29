export const holidays = new Map<string, string>([
  ['1-1', '🎉 Yılbaşı'],
  ['4-23', '🇹🇷 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı'],
  ['5-1', '👷 1 Mayıs Emek ve Dayanışma Günü'],
  ['5-19', '🇹🇷 19 Mayıs Atatürk\'ü Anma, Gençlik ve Spor Bayramı'],
  ['7-15', '🇹🇷 15 Temmuz Demokrasi ve Milli Birlik Günü'],
  ['8-30', '🇹🇷 30 Ağustos Zafer Bayramı'],
  ['10-29', '🇹🇷 29 Ekim Cumhuriyet Bayramı'],
  // Ramazan Bayramı 2026
  ['3-19', '🕌 Ramazan Bayramı Arefe'],
  ['3-20', '🕌 Ramazan Bayramı (1.Gün)'],
  ['3-21', '🕌 Ramazan Bayramı (2.Gün)'],
  ['3-22', '🕌 Ramazan Bayramı (3.Gün)'],
  // Kurban Bayramı 2026
  ['5-26', '🐑 Kurban Bayramı Arefe'],
  ['5-27', '🐑 Kurban Bayramı (1.Gün)'],
  ['5-28', '🐑 Kurban Bayramı (2.Gün)'],
  ['5-29', '🐑 Kurban Bayramı (3.Gün)'],
  ['5-30', '🐑 Kurban Bayramı (4.Gün)'],
  // Kandiller 2026
  ['1-13', '🌙 Regaip Kandili'],
  ['2-2', '🌙 Miraç Kandili'],
  ['2-12', '🌙 Berat Kandili'],
  ['3-9', '🌙 Kadir Gecesi'],
  ['9-26', '🌙 Mevlid Kandili'],
]);

export function getHolidaysForMonth(year: number, month: number): Map<string, string> {
    const monthHolidays = new Map<string, string>();
    holidays.forEach((name, key) => {
        const [hMonth, hDay] = key.split('-').map(Number);
        if (hMonth === month + 1) { // month is 0-indexed
            monthHolidays.set(key, name);
        }
    });
    return monthHolidays;
}
