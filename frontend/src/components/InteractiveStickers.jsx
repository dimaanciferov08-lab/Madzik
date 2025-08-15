import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sparkles, Star, Zap, Crown, Flame } from 'lucide-react';

const InteractiveStickers = ({ onStickerInteract }) => {
  const [activeStickers, setActiveStickers] = useState([]);

  const stickers = [
    { 
      id: 'star', 
      icon: Star, 
      label: 'Звезда', 
      color: 'text-yellow-400', 
      effect: 'bounce' 
    },
    { 
      id: 'flame', 
      icon: Flame, 
      label: 'Огонь', 
      color: 'text-red-500', 
      effect: 'pulse' 
    },
    { 
      id: 'crown', 
      icon: Crown, 
      label: 'Корона', 
      color: 'text-purple-400', 
      effect: 'spin' 
    },
    { 
      id: 'sparkle', 
      icon: Sparkles, 
      label: 'Искры', 
      color: 'text-pink-400', 
      effect: 'wiggle' 
    },
    { 
      id: 'zap', 
      icon: Zap, 
      label: 'Молния', 
      color: 'text-blue-400', 
      effect: 'shake' 
    }
  ];

  const handleStickerClick = (sticker) => {
    // Add sticker to active list with random position
    const newSticker = {
      ...sticker,
      id: Date.now(),
      x: Math.random() * 80 + 10, // 10-90%
      y: Math.random() * 60 + 20, // 20-80%
    };

    setActiveStickers(prev => [...prev, newSticker]);
    onStickerInteract?.(sticker);

    // Remove sticker after 3 seconds
    setTimeout(() => {
      setActiveStickers(prev => prev.filter(s => s.id !== newSticker.id));
    }, 3000);
  };

  return (
    <>
      {/* Active Stickers Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {activeStickers.map((sticker) => {
          const IconComponent = sticker.icon;
          return (
            <div
              key={sticker.id}
              className={`absolute animate-${sticker.effect} transition-all duration-300`}
              style={{
                left: `${sticker.x}%`,
                top: `${sticker.y}%`,
                animation: `${sticker.effect} 0.6s ease-in-out infinite`
              }}
            >
              <IconComponent 
                className={`w-8 h-8 ${sticker.color} drop-shadow-lg`}
              />
            </div>
          );
        })}
      </div>

      {/* Sticker Selector */}
      <div className="flex flex-col items-center gap-2">
        <Button
          variant="ghost"
          size="lg"
          className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0 transition-all duration-200 hover:scale-110"
        >
          <Sparkles className="w-6 h-6" />
        </Button>
        
        {/* Quick Sticker Buttons */}
        <div className="flex flex-col gap-1 opacity-80 hover:opacity-100 transition-opacity">
          {stickers.slice(0, 3).map((sticker) => {
            const IconComponent = sticker.icon;
            return (
              <Button
                key={sticker.id}
                variant="ghost"
                size="sm"
                onClick={() => handleStickerClick(sticker)}
                className={`w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm ${sticker.color} hover:bg-black/50 p-0 transition-all duration-200 hover:scale-110`}
                title={sticker.label}
              >
                <IconComponent className="w-4 h-4" />
              </Button>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0,-8px,0);
          }
          70% {
            transform: translate3d(0,-4px,0);
          }
          90% {
            transform: translate3d(0,-2px,0);
          }
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes wiggle {
          0%, 7% {
            transform: rotateZ(0);
          }
          15% {
            transform: rotateZ(-15deg);
          }
          20% {
            transform: rotateZ(10deg);
          }
          25% {
            transform: rotateZ(-10deg);
          }
          30% {
            transform: rotateZ(6deg);
          }
          35% {
            transform: rotateZ(-4deg);
          }
          40%, 100% {
            transform: rotateZ(0);
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-2px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(2px);
          }
        }
      `}</style>
    </>
  );
};

export default InteractiveStickers;