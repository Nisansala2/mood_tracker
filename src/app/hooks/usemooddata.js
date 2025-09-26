import { useState } from 'react';

export function useMoodData() {
  const [moods, setMoods] = useState([]);

  const addMood = (date, moodType) => {
    setMoods(prevMoods => [...prevMoods, { date, moodType }]);
  };

  return { moods, addMood };
}
