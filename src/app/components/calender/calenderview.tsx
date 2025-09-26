import React from 'react';

interface CalendarViewProps {
  currentMonth: Date;
  selectedDate: Date;
  onDaySelect: (date: Date) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ currentMonth, selectedDate, onDaySelect }) => {
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="p-2"></div>);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const isSelected = selectedDate.toDateString() === date.toDateString();
    days.push(
      <div
        key={day}
        onClick={() => onDaySelect(date)}
        className={`p-2 cursor-pointer ${isSelected ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'}`}
      >
        {day}
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-2 font-bold">{day}</div>
        ))}
        {days}
      </div>
    </div>
  );
};

export default CalendarView;
