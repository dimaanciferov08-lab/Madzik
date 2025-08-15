import React, { useState } from 'react';
import { Home, Search, Plus, Heart, User, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Navigation = ({ activeTab, onTabChange, currentUser, onUploadClick }) => {
  const [rippleEffect, setRippleEffect] = useState(null);

  const navItems = [
    { id: 'home', icon: Home, label: 'Главная', gradient: 'from-pink-500 to-red-500' },
    { id: 'search', icon: Search, label: 'Поиск', gradient: 'from-blue-500 to-purple-500' },
    { id: 'upload', icon: Plus, label: 'Добавить', isSpecial: true },
    { id: 'notifications', icon: Heart, label: 'Уведомления', hasNotification: true, gradient: 'from-red-500 to-pink-500' },
    { id: 'profile', icon: User, label: 'Профиль', gradient: 'from-purple-500 to-indigo-500' },
  ];

  const handleTabClick = (item, event) => {
    if (item.isSpecial) {
      onUploadClick();
      // Create ripple effect
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      setRippleEffect({ x, y, id: Date.now() });
      setTimeout(() => setRippleEffect(null), 600);
    } else {
      onTabChange(item.id);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-gray-800/50 px-4 py-2 z-50">
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 animate-pulse"></div>
      
      <div className="flex items-center justify-around max-w-md mx-auto relative">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          if (item.isSpecial) {
            return (
              <div key={item.id} className="relative">
                <Button
                  onClick={(e) => handleTabClick(item, e)}
                  className="relative bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white w-14 h-14 rounded-2xl p-0 shadow-2xl transition-all duration-300 hover:scale-110 hover:rotate-12 overflow-hidden"
                >
                  <Icon className="w-7 h-7 relative z-10" />
                  
                  {/* Sparkle effects */}
                  <Sparkles className="absolute top-1 right-1 w-3 h-3 text-white/70 animate-ping" />
                  <Sparkles className="absolute bottom-1 left-1 w-3 h-3 text-white/70 animate-ping delay-300" />
                  
                  {/* Ripple effect */}
                  {rippleEffect && (
                    <div
                      className="absolute bg-white/30 rounded-full animate-ping"
                      style={{
                        left: rippleEffect.x - 10,
                        top: rippleEffect.y - 10,
                        width: 20,
                        height: 20,
                      }}
                    />
                  )}
                </Button>
              </div>
            );
          }

          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={(e) => handleTabClick(item, e)}
              className={`relative flex flex-col items-center gap-1 p-3 transition-all duration-300 rounded-xl ${
                isActive 
                  ? `text-white bg-gradient-to-r ${item.gradient} shadow-lg scale-105` 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 transition-all duration-300 ${isActive ? 'scale-110' : ''}`} />
                
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute -inset-1 bg-gradient-to-r from-white/20 to-white/10 rounded-lg animate-pulse"></div>
                )}
                
                {/* Notification badge */}
                {item.hasNotification && (
                  <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs animate-bounce">
                    3
                  </Badge>
                )}
              </div>
              
              <span className={`text-xs font-medium transition-all duration-300 ${
                isActive ? 'text-white drop-shadow-lg' : ''
              }`}>
                {item.label}
              </span>
              
              {/* Bottom glow for active tab */}
              {isActive && (
                <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r ${item.gradient} rounded-full blur-sm`}></div>
              )}
            </Button>
          );
        })}
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-50"></div>
    </nav>
  );
};

export default Navigation;