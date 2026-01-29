'use client';

import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMonthSummary, getShiftForDate, getTodayShiftInfo, ShiftType } from '@/lib/shift-logic';
import { getHolidaysForMonth, holidays } from '@/lib/holidays';
import { ChevronLeft, ChevronRight, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

function DashboardHeader() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [todayShift, setTodayShift] = useState('');

  useEffect(() => {
    const todayShiftInfo = getTodayShiftInfo();
    setTodayShift(`Bugün → Gündüz: ${todayShiftInfo.day} | Gece: ${todayShiftInfo.night}`);
    
    const timer = setInterval(() => {
      const n = new Date();
      setTime(n.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDate(n.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="text-center bg-gradient-to-br from-card to-secondary mb-4">
      <CardContent className="p-6">
        <div className="flex justify-center items-center gap-3 mb-2 font-headline">
          <Shield className="size-9 text-primary" />
          <div className="text-2xl font-extrabold text-primary">ANFA GÜVENLİK</div>
        </div>
        <div className="text-sm text-muted-foreground">{date}</div>
        <div className="text-5xl font-bold text-primary my-2 font-headline">{time}</div>
        <div className="text-xs text-amber-400">{todayShift}</div>
      </CardContent>
    </Card>
  );
}

function ShiftSelector({ selectedShift, onShiftChange }: { selectedShift: number; onShiftChange: (shift: number) => void; }) {
  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="text-primary text-lg">Vardiya Seçimi</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((s) => (
            <Button
              key={s}
              variant={selectedShift === s ? 'default' : 'secondary'}
              onClick={() => onShiftChange(s)}
              className="h-12 text-base"
            >
              {s}. Vardiya
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Calendar({ year, month, shiftGroup, onMonthChange }: { year: number, month: number, shiftGroup: number; onMonthChange: (newDate: Date) => void; }) {
  const monthTitle = new Date(year, month).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const handlePrevMonth = () => onMonthChange(new Date(year, month - 1, 1));
  const handleNextMonth = () => onMonthChange(new Date(year, month + 1, 1));
  
  const weekdays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cts', 'Paz'];

  return (
    <Card className="mb-4">
        <CardHeader className="flex flex-row items-center justify-between !pb-4">
          <Button variant="ghost" size="icon" onClick={handlePrevMonth} aria-label="Önceki Ay">
            <ChevronLeft />
          </Button>
          <CardTitle className="text-primary text-lg capitalize">{monthTitle}</CardTitle>
          <Button variant="ghost" size="icon" onClick={handleNextMonth} aria-label="Sonraki Ay">
            <ChevronRight />
          </Button>
        </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-2">
            {weekdays.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const date = new Date(year, month, day);
            const shiftType: ShiftType = getShiftForDate(date)[shiftGroup - 1];
            const holidayKey = `${month + 1}-${day}`;
            const isHoliday = holidays.has(holidayKey);
            const isToday = date.toDateString() === today.toDateString();

            return (
              <div
                key={day}
                className={cn(
                  'aspect-square flex items-center justify-center rounded-md text-sm',
                  {
                    'bg-emerald-500/30 text-emerald-100': shiftType === 'gunduz',
                    'bg-sky-500/30 text-sky-100': shiftType === 'gece',
                    'bg-slate-600/50 text-slate-300': shiftType === 'izin',
                    'outline outline-2 outline-amber-400': isHoliday,
                    'outline outline-2 outline-primary shadow-lg shadow-primary/30': isToday,
                  }
                )}
              >
                {day}
              </div>
            );
          })}
        </div>
        <Summary year={year} month={month} shiftGroup={shiftGroup} />
        <HolidayInfo year={year} month={month} />
      </CardContent>
    </Card>
  );
}

function Summary({ year, month, shiftGroup }: { year: number, month: number, shiftGroup: number }) {
  const summary = useMemo(() => getMonthSummary(year, month, shiftGroup), [year, month, shiftGroup]);
  
  return (
    <div className="flex justify-around mt-4 text-center">
      <div>
        <div className="text-3xl font-bold font-headline">{summary.gunduz}</div>
        <div className="text-xs text-muted-foreground">Gündüz</div>
      </div>
      <div>
        <div className="text-3xl font-bold font-headline">{summary.gece}</div>
        <div className="text-xs text-muted-foreground">Gece</div>
      </div>
      <div>
        <div className="text-3xl font-bold font-headline">{summary.izin}</div>
        <div className="text-xs text-muted-foreground">İzin</div>
      </div>
    </div>
  );
}

function HolidayInfo({ year, month }: { year: number, month: number }) {
  const monthHolidays = useMemo(() => getHolidaysForMonth(year, month), [year, month]);
  
  if (monthHolidays.size === 0) return null;

  return (
    <div className="mt-4 p-3 bg-card border-l-4 border-amber-400 rounded-lg text-sm space-y-1">
      {[...monthHolidays.values()].map(name => <div key={name}>{name}</div>)}
    </div>
  );
}

export function Dashboard() {
  const [selectedShift, setSelectedShift] = useState(1);
  const [currentDate, setCurrentDate] = useState(new Date());

  const handleShiftChange = (shift: number) => {
    setSelectedShift(shift);
  };

  return (
    <div className="space-y-4">
      <DashboardHeader />
      <ShiftSelector selectedShift={selectedShift} onShiftChange={handleShiftChange} />
      <Calendar
        year={currentDate.getFullYear()}
        month={currentDate.getMonth()}
        shiftGroup={selectedShift}
        onMonthChange={setCurrentDate}
      />
    </div>
  );
}
