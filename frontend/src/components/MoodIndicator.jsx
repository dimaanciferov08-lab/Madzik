import React from 'react';
import { Badge } from './ui/badge';

const MoodIndicator = ({ mood, onMoodChange }) => {
  const moods = [
    { 
      name: 'energetic', 
      emoji: '⚡', 
      label: 'Энергично', 
      color: 'bg-gradient-to-r from-pink-500 to-red-500',
      description: 'Заряжает энергией!'
    },
    { 
      name: 'chill', 
      emoji: '😌', 
      label: 'Расслабленно', 
      color: 'bg-gradient-to-r from-blue-500 to-purple-500',
      description: 'Спокойная атмосфера'
    },
    { 
      name: 'funny', 
      emoji: '😂', 
      label: 'Смешно', 
      color: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      description: 'Поднимает настроение'
    },
    { 
      name: 'romantic', 
      emoji: '💕', 
      label: 'Романтично', 
      color: 'bg-gradient-to-r from-pink-400 to-rose-500',
      description: 'Нежная атмосфера'
    },
    { 
      name: 'mysterious', 
      emoji: '🌙', 
      label: 'Загадочно', 
      color: 'bg-gradient-to-r from-purple-600 to-indigo-600',
      description: 'Интригующий контент'
    }
  ];

  const currentMood = moods.find(m => m.name === mood) || moods[0];

  return (
    <div className="flex items-center gap-2 mb-2">
      <Badge 
        className={`${currentMood.color} text-white text-xs px-2 py-1 border-0 shadow-lg`}
        title={currentMood.description}
      >
        <span className="mr-1">{currentMood.emoji}</span>
        {currentMood.label}
      </Badge>
      
      {/* Mood glow effect */}
      <div 
        className={`absolute -top-1 -left-1 w-full h-full rounded-full opacity-30 blur-sm ${currentMood.color}`}
        style={{ zIndex: -1 }}
      />
    </div>
  );
};

export default MoodIndicator;