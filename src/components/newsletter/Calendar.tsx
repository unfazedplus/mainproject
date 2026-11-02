import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const today = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const previousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const selectDate = (day: number) => {
    const selected = new Date(currentYear, currentMonth, day);
    setSelectedDate(selected);
  };

  const isToday = (day: number) => {
    return today.getDate() === day && 
           today.getMonth() === currentMonth && 
           today.getFullYear() === currentYear;
  };

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day && 
           selectedDate?.getMonth() === currentMonth && 
           selectedDate?.getFullYear() === currentYear;
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} aria-hidden="true" />);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(
        <button
          key={day}
          type="button"
          className={`flex aspect-square w-full items-center justify-center rounded-lg text-xs font-medium transition-colors sm:text-sm ${
            isToday(day) 
              ? 'bg-orange-500 text-white font-semibold' 
              : isSelected(day)
              ? 'bg-orange-100 text-orange-700 ring-1 ring-inset ring-orange-300 dark:bg-orange-900/30 dark:text-orange-300'
              : 'hover:bg-surface-secondary text-ink'
          }`}
          onClick={() => selectDate(day)}
          aria-label={`${monthNames[currentMonth]} ${day}, ${currentYear}`}
          aria-pressed={isSelected(day)}
        >
          {day}
        </button>
      );
    }
    
    return days;
  };

  return (
    <div className="app-panel w-full p-3 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button 
          type="button"
          className="icon-button h-10 min-h-10 w-10 shrink-0 border-transparent"
          onClick={previousMonth}
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <h3 className="truncate text-sm font-semibold text-ink sm:text-base">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <button 
          type="button"
          className="icon-button h-10 min-h-10 w-10 shrink-0 border-transparent"
          onClick={nextMonth}
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      
      <div className="mb-1 grid grid-cols-7 gap-1">
        {dayNames.map(day => (
          <div key={day} className="flex aspect-square items-center justify-center text-[10px] font-semibold uppercase text-ink-muted sm:text-xs">
            <span className="sm:hidden">{day.charAt(0)}</span>
            <span className="hidden sm:inline">{day}</span>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {renderCalendarDays()}
      </div>
    </div>
  );
}
