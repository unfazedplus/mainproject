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
      days.push(<div key={`empty-${i}`} className="w-6 h-6 sm:w-8 sm:h-8"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(
        <button
          key={day}
          className={`w-6 h-6 sm:w-8 sm:h-8 text-xs sm:text-sm rounded-lg flex items-center justify-center transition-all duration-200 ${
            isToday(day) 
              ? 'bg-orange-500 text-white font-semibold' 
              : isSelected(day)
              ? 'bg-purple-500 text-white font-semibold'
              : 'hover:bg-surface-secondary text-ink'
          }`}
          onClick={() => selectDate(day)}
        >
          {day}
        </button>
      );
    }
    
    return days;
  };

  return (
    <div className="bg-surface border border-line p-3 sm:p-6 rounded-lg sm:rounded-xl shadow-custom">
      <div className="flex items-center justify-between mb-4">
        <button 
          className="p-1 sm:p-2 hover:bg-surface-secondary rounded-lg transition-colors duration-200"
          onClick={previousMonth}
        >
          <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 text-ink-muted" />
        </button>
        <h3 className="text-sm sm:text-lg font-semibold text-ink">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <button 
          className="p-1 sm:p-2 hover:bg-surface-secondary rounded-lg transition-colors duration-200"
          onClick={nextMonth}
        >
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-ink-muted" />
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map(day => (
          <div key={day} className="w-6 h-6 sm:w-8 sm:h-8 text-xs font-medium text-ink-muted flex items-center justify-center">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {renderCalendarDays()}
      </div>
    </div>
  );
}