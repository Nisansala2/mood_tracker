import React from 'react';

interface MoodInsightProps {
  moods: { date: Date; moodType: string }[];
}

const MoodInsight: React.FC<MoodInsightProps> = ({ moods }) => {
  const moodCounts = moods.reduce((acc, mood) => {
    acc[mood.moodType] = (acc[mood.moodType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Mood Insights</h2>
      <ul>
        {Object.entries(moodCounts).map(([mood, count]) => (
          <li key={mood} className="mb-2">
            {mood}: {count} times
          </li>
        ))}
      </ul>
      {moods.length === 0 && <p>No moods recorded yet.</p>}
    </div>
  );
};

export default MoodInsight;
