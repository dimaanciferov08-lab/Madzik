import React from 'react';
import { Home, Search, Plus, Heart, User } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Navigation = ({ activeTab, onTabChange, currentUser, onUploadClick }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Главная' },
    { id: 'search', icon: Search, label: 'Поиск' },
    { id: 'upload', icon: Plus, label: 'Добавить', isSpecial: true },
    { id: 'notifications', icon: Heart, label: 'Уведомления', hasNotification: true },
    { id: 'profile', icon: User, label: 'Профиль' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 px-4 py-2 z-50">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          if (item.isSpecial) {
            return (
              <Button
                key={item.id}
                onClick={onUploadClick}
                className="relative bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white w-12 h-12 rounded-2xl p-0 shadow-lg"
              >
                <Icon className="w-6 h-6" />
              </Button>
            );
          }

          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center gap-1 p-2 transition-colors duration-200 ${
                isActive 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                {item.hasNotification && (
                  <Badge className="absolute -top-2 -right-2 w-4 h-4 p-0 bg-red-500 text-white text-xs">
                    3
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium">
                {item.label}
              </span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;