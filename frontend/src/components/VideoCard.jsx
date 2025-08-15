import React, { useState } from 'react';
import { MessageCircle, Share, Bookmark, MoreHorizontal, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import VideoPlayer from './VideoPlayer';
import EmojiReactions from './EmojiReactions';
import ParticleBackground from './ParticleBackground';
import MoodIndicator from './MoodIndicator';
import InteractiveStickers from './InteractiveStickers';
import { formatNumber } from '../mock/data';

const VideoCard = ({ video, isVisible, onUserClick, onCommentClick }) => {
  const [isFollowed, setIsFollowed] = useState(video.isFollowed);
  const [isSaved, setIsSaved] = useState(false);
  const [reactions, setReactions] = useState(video.reactions || {});
  const [userReaction, setUserReaction] = useState(null); // Отслеживаем реакцию пользователя

  const handleFollow = () => {
    setIsFollowed(!isFollowed);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        text: video.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleReaction = (reactionName) => {
    setReactions(prev => {
      const newReactions = { ...prev };
      
      // Убираем предыдущую реакцию пользователя
      if (userReaction) {
        newReactions[userReaction] = Math.max(0, (newReactions[userReaction] || 0) - 1);
      }
      
      if (reactionName === null) {
        // Пользователь убирает реакцию
        setUserReaction(null);
      } else {
        // Добавляем новую реакцию
        newReactions[reactionName] = (newReactions[reactionName] || 0) + 1;
        setUserReaction(reactionName);
      }
      
      return newReactions;
    });
  };

  const handleStickerInteract = (sticker) => {
    // Add some fun interaction feedback
    console.log('Sticker interaction:', sticker);
  };

  return (
    <div className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground 
        mood={video.mood || 'energetic'} 
        intensity={0.4}
      />

      {/* Video Player */}
      <VideoPlayer video={video} isVisible={isVisible} className="w-full h-full" />

      {/* Interactive Stickers Overlay */}
      <InteractiveStickers onStickerInteract={handleStickerInteract} />

      {/* User Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
        <div className="flex items-end justify-between">
          
          {/* Left Side - User Info and Description */}
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-3 mb-3">
              <Avatar 
                className="w-12 h-12 ring-2 ring-white/30 cursor-pointer transition-all duration-200 hover:ring-white/50 hover:scale-105" 
                onClick={() => onUserClick(video.user)}
              >
                <AvatarImage src={video.user.avatar} alt={video.user.displayName} />
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold">
                  {video.user.displayName[0]}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 
                    className="text-white font-semibold text-sm cursor-pointer hover:underline transition-all duration-200"
                    onClick={() => onUserClick(video.user)}
                  >
                    @{video.user.username}
                  </h3>
                  {video.user.verified && (
                    <Badge variant="secondary" className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-1 py-0 animate-pulse">
                      ✓
                    </Badge>
                  )}
                </div>
                <p className="text-white/80 text-xs">{formatNumber(video.user.followers)} подписчиков</p>
              </div>

              {!isFollowed && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white text-xs px-3 py-1 h-8 shadow-lg transition-all duration-200 hover:scale-105"
                  onClick={handleFollow}
                >
                  <UserPlus className="w-3 h-3 mr-1" />
                  Подписаться
                </Button>
              )}
            </div>

            <div className="space-y-2">
              {/* Mood Indicator */}
              <MoodIndicator mood={video.mood} />

              <h2 className="text-white font-medium text-sm line-clamp-2 drop-shadow-lg">
                {video.title}
              </h2>
              <p className="text-white/90 text-sm line-clamp-3 drop-shadow-sm">
                {video.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {video.tags.map((tag, index) => (
                  <span key={index} className="text-cyan-300 text-xs hover:text-cyan-200 cursor-pointer transition-colors duration-200">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-white/70 text-xs">
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                  {formatNumber(video.views)} просмотров
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                  {new Date(video.createdAt).toLocaleDateString('ru-RU')}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Action Buttons */}
          <div className="flex flex-col items-center gap-4">
            
            {/* Emoji Reactions */}
            <EmojiReactions 
              onReact={handleReaction}
              currentReactions={reactions}
              userReaction={userReaction}
            />

            {/* Comment Button */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="lg"
                className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0 transition-all duration-200 hover:scale-110 backdrop-blur-sm"
                onClick={() => onCommentClick(video)}
              >
                <MessageCircle className="w-6 h-6" />
              </Button>
              <span className="text-white text-xs mt-1 font-medium">
                {formatNumber(video.comments)}
              </span>
            </div>

            {/* Save Button */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="lg"
                className={`w-12 h-12 rounded-full p-0 transition-all duration-200 hover:scale-110 backdrop-blur-sm ${
                  isSaved 
                    ? 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                onClick={handleSave}
              >
                <Bookmark className={`w-6 h-6 transition-all duration-200 ${isSaved ? 'fill-current scale-110' : ''}`} />
              </Button>
              <span className="text-white text-xs mt-1 font-medium">
                Сохранить
              </span>
            </div>

            {/* Share Button */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="lg"
                className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0 transition-all duration-200 hover:scale-110 backdrop-blur-sm"
                onClick={handleShare}
              >
                <Share className="w-6 h-6" />
              </Button>
              <span className="text-white text-xs mt-1 font-medium">
                {formatNumber(video.shares)}
              </span>
            </div>

            {/* More Options */}
            <Button
              variant="ghost"
              size="lg"
              className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0 transition-all duration-200 hover:scale-110 backdrop-blur-sm"
            >
              <MoreHorizontal className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;