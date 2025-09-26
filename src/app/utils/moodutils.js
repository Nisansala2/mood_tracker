import { MOOD_TYPES } from '../constants';

export const getChartData = (moods) => {
  // Chart data processing logic
};

export const getMoodDistribution = (moods) => {
  const distribution = {};
  Object.values(moods).forEach(mood => {
    distribution[mood.name] = (distribution[mood.name] || 0) + 1;
  });
  
  return Object.entries(distribution).map(([name, count]) => {
    const moodType = MOOD_TYPES.find(m => m.name === name);
    return {
      name,
      count,
      emoji: moodType?.emoji || '😐',
      color: moodType?.color || '#4D96FF'
    };
  });
};

export const getWeeklyAverage = (moods) => {
  // Weekly average calculation logic
};