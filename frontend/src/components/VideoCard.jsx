import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import VideoPlayer from './VideoPlayer';
import { formatNumber } from '../mock/data';

const VideoCard = ({ video, isVisible, onUserClick, onCommentClick }) => {
  const [isLiked, setIsLiked] = useState(video.isLiked);
  const [isFollowed, setIsFollowed] = useState(video.isFollowed);
  const [isSaved, setIsSaved] = useState(false);
  const [likes, setLikes] = useState(video.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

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

  return (
    <div className="relative w-full h-screen bg-black flex items-center justify-center">
      {/* Video Player */}
      <VideoPlayer video={video} isVisible={isVisible} className="w-full h-full" />

      {/* User Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
        <div className="flex items-end justify-between">
          
          {/* Left Side - User Info and Description */}
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-3 mb-3">
              <Avatar 
                className="w-12 h-12 ring-2 ring-white/20 cursor-pointer" 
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
                    className="text-white font-semibold text-sm cursor-pointer hover:underline"
                    onClick={() => onUserClick(video.user)}
                  >
                    @{video.user.username}
                  </h3>
                  {video.user.verified && (
                    <Badge variant="secondary" className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-1 py-0">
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
                  className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 h-8"
                  onClick={handleFollow}
                >
                  <UserPlus className="w-3 h-3 mr-1" />
                  Подписаться
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="text-white font-medium text-sm line-clamp-2">
                {video.title}
              </h2>
              <p className="text-white/90 text-sm line-clamp-3">
                {video.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {video.tags.map((tag, index) => (
                  <span key={index} className="text-blue-300 text-xs">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-white/70 text-xs">
                <span>{formatNumber(video.views)} просмотров</span>
                <span>•</span>
                <span>{new Date(video.createdAt).toLocaleDateString('ru-RU')}</span>
              </div>
            </div>
          </div>

          {/* Right Side - Action Buttons */}
          <div className="flex flex-col items-center gap-4">
            
            {/* Like Button */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="lg"
                className={`w-12 h-12 rounded-full p-0 transition-all duration-200 ${
                  isLiked 
                    ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                onClick={handleLike}
              >
                <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
              <span className="text-white text-xs mt-1 font-medium">
                {formatNumber(likes)}
              </span>
            </div>

            {/* Comment Button */}
            <div className="flex flex-col items-center">
              <Button
                variant="ghost"
                size="lg"
                className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0"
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
                className={`w-12 h-12 rounded-full p-0 transition-all duration-200 ${
                  isSaved 
                    ? 'bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/30' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                onClick={handleSave}
              >
                <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-current' : ''}`} />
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
                className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0"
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
              className="w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 p-0"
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