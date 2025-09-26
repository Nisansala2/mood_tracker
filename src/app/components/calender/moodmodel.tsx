import React from 'react';

interface MoodModalProps {
  isOpen: boolean;
  selectedDate: Date;
  onClose: () => void;
  onSelectMood: (moodType: string) => void;
}

const MoodModal: React.FC<MoodModalProps> = ({ isOpen, selectedDate, onClose, onSelectMood }) => {
  if (!isOpen) return null;

  const moodTypes = ['happy', 'sad', 'angry', 'neutral', 'excited'];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg">
        <h2>Select Mood for {selectedDate.toDateString()}</h2>
        <div className="flex space-x-2 mt-4">
          {moodTypes.map(mood => (
            <button
              key={mood}
              onClick={() => onSelectMood(mood)}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              {mood}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-gray-500 text-white rounded">
          Close
        </button>
      </div>
    </div>
  );
};

export default MoodModal;
