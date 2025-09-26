"use client";

import React, { useState } from 'react';
import { Header, Navigation, StartsFooter } from './components/common';
import { CalendarView, MoodModel } from './components/calender';
import { MoodInsight } from './components/analystics';
import { useMoodData } from './hooks/usemooddata';
import './globals.css';

const App = () => {
  const [currentView, setCurrentView] = useState('calendar');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showMoodModal, setShowMoodModal] = useState(false);
  
  const { moods, addMood } = useMoodData();

  const handleDaySelect = (date: Date) => {
    setSelectedDate(date);
    setShowMoodModal(true);
  };

  const handleMoodSelect = (moodType: string) => {
    addMood(selectedDate, moodType);
    setShowMoodModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        <Header />
        <Navigation currentView={currentView} setCurrentView={setCurrentView} />
       
        {/* Render views based on currentView */}
        {currentView === 'calendar' && (
          <CalendarView
            currentMonth={currentMonth}
            selectedDate={selectedDate}
            onDaySelect={handleDaySelect}
          />
        )}
        {currentView === 'analytics' && (
          <MoodInsight moods={moods} />
        )}
        
        <MoodModel
          isOpen={showMoodModal}
          selectedDate={selectedDate}
          onClose={() => setShowMoodModal(false)}
          onSelectMood={handleMoodSelect}
        />
        
        <StartsFooter moods={moods} />
      </div>
    </div>
  );
};

export default App;
