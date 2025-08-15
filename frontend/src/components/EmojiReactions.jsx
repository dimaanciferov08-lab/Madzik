import React, { useState } from 'react';
import { Button } from './ui/button';

const EmojiReactions = ({ onReact, currentReactions = {}, userReaction = null }) => {
  const [showReactions, setShowReactions] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState([]);

  const reactions = [
    { emoji: '❤️', name: 'love', color: 'text-red-500' },
    { emoji: '😂', name: 'laugh', color: 'text-yellow-500' },
    { emoji: '😮', name: 'wow', color: 'text-blue-500' },
    { emoji: '😢', name: 'sad', color: 'text-gray-400' },
    { emoji: '😡', name: 'angry', color: 'text-red-600' },
    { emoji: '🔥', name: 'fire', color: 'text-orange-500' },
    { emoji: '💯', name: 'perfect', color: 'text-purple-500' },
    { emoji: '🤔', name: 'thinking', color: 'text-yellow-600' }
  ];

  const handleReaction = (reaction) => {
    // Если пользователь уже выбрал эту реакцию, отменяем её
    if (userReaction === reaction.name) {
      onReact(null); // Отменяем реакцию
      setShowReactions(false);
      return;
    }

    // Если пользователь уже выбрал другую реакцию, заменяем её
    onReact(reaction.name);
    setShowReactions(false);
    
    // Add floating emoji animation
    const id = Date.now();
    setFloatingEmojis(prev => [...prev, { 
      id, 
      emoji: reaction.emoji,
      x: Math.random() * 100,
      y: 100
    }]);

    // Remove floating emoji after animation
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => e.id !== id));
    }, 2000);
  };

  const getTotalReactions = () => {
    return Object.values(currentReactions).reduce((sum, count) => sum + count, 0);
  };

  const getCurrentReaction = () => {
    if (userReaction) {
      return reactions.find(r => r.name === userReaction);
    }
    
    // Если пользователь не выбрал реакцию, показываем самую популярную
    const entries = Object.entries(currentReactions);
    if (entries.length === 0) return reactions[0];
    
    const topEntry = entries.reduce((max, current) => 
      current[1] > max[1] ? current : max
    );
    
    return reactions.find(r => r.name === topEntry[0]) || reactions[0];
  };

  return (
    <div className="relative">
      {/* Floating Emojis */}
      {floatingEmojis.map(emoji => (
        <div
          key={emoji.id}
          className="absolute pointer-events-none text-2xl animate-bounce"
          style={{
            left: `${emoji.x}%`,
            bottom: `${emoji.y}%`,
            animation: 'floatUp 2s ease-out forwards'
          }}
        >
          {emoji.emoji}
        </div>
      ))}

      {/* Reactions Panel */}
      {showReactions && (
        <div className="absolute bottom-16 right-0 bg-black/80 backdrop-blur-sm rounded-3xl p-3 border border-white/20 animate-in fade-in-0 zoom-in-95 duration-200">
          <div className="grid grid-cols-4 gap-2">
            {reactions.map((reaction) => (
              <Button
                key={reaction.name}
                variant="ghost"
                size="sm"
                onClick={() => handleReaction(reaction)}
                className={`w-12 h-12 rounded-full hover:scale-110 transition-all duration-200 text-xl ${
                  userReaction === reaction.name 
                    ? 'bg-white/20 scale-110 ring-2 ring-white/50' 
                    : 'hover:bg-white/10'
                }`}
              >
                {reaction.emoji}
              </Button>
            ))}
          </div>
          
          {/* Подсказка */}
          <div className="text-center mt-2 text-xs text-white/70">
            {userReaction ? 'Нажмите еще раз чтобы убрать' : 'Выберите реакцию'}
          </div>
        </div>
      )}

      {/* Main Reaction Button */}
      <div className="flex flex-col items-center">
        <Button
          variant="ghost"
          size="lg"
          className={`w-12 h-12 rounded-full p-0 transition-all duration-200 hover:scale-110 ${
            userReaction 
              ? 'bg-white/20 text-white ring-2 ring-white/30' 
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
          onMouseEnter={() => setShowReactions(true)}
          onMouseLeave={() => setShowReactions(false)}
          onClick={() => {
            const currentReaction = getCurrentReaction();
            handleReaction(currentReaction);
          }}
        >
          <span className="text-2xl">{getCurrentReaction().emoji}</span>
        </Button>
        <span className="text-white text-xs mt-1 font-medium">
          {getTotalReactions() > 0 ? getTotalReactions() : '0'}
        </span>
        {userReaction && (
          <span className="text-white/70 text-xs">Вы: {getCurrentReaction().emoji}</span>
        )}
      </div>

      <style jsx>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          50% {
            opacity: 1;
            transform: translateY(-30px) scale(1.2);
          }
          100% {
            opacity: 0;
            transform: translateY(-60px) scale(0.8);
          }
        }
      `}</style>
    </div>
  );
};

export default EmojiReactions;