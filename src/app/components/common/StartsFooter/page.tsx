import React from 'react';

interface StartsFooterProps {
  moods: { date: Date; moodType: string }[];
}

const StartsFooter: React.FC<StartsFooterProps> = ({ moods }) => {
  const totalMoods = moods.length;
  const averageMood = moods.length > 0 ? moods.reduce((sum, mood) => sum + (mood.moodType === 'happy' ? 1 : 0), 0) / moods.length : 0;

  return (
    <footer className="mt-8 p-4 bg-gray-100 rounded-lg">
      <p>Total Moods Recorded: {totalMoods}</p>
      <p>Average Happiness: {(averageMood * 100).toFixed(1)}%</p>
    </footer>
  );
};

export default StartsFooter;
