import React, { useState } from 'react';
import { ArrowLeft, Settings, MoreHorizontal, Grid, Heart, Bookmark, UserPlus, MessageCircle, Share } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { formatNumber } from '../mock/data';

const ProfilePage = ({ user, onBack, isOwnProfile = false }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState('videos');

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const mockUserVideos = [
    {
      id: 1,
      thumbnailUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=200&h=300&fit=crop",
      views: 125000,
      duration: 15
    },
    {
      id: 2,
      thumbnailUrl: "https://images.unsplash.com/photo-1594736797933-d0b22787d16b?w=200&h=300&fit=crop",
      views: 280000,
      duration: 23
    },
    {
      id: 3,
      thumbnailUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&h=300&fit=crop",
      views: 520000,
      duration: 18
    },
    {
      id: 4,
      thumbnailUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=300&fit=crop",
      views: 390000,
      duration: 27
    },
    {
      id: 5,
      thumbnailUrl: "https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=200&h=300&fit=crop",
      views: 185000,
      duration: 21
    },
    {
      id: 6,
      thumbnailUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=200&h=300&fit=crop",
      views: 95000,
      duration: 12
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white hover:text-white/80 p-2"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        
        <div className="text-center flex-1">
          <h1 className="text-lg font-semibold">@{user.username}</h1>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:text-white/80 p-2"
        >
          <MoreHorizontal className="w-6 h-6" />
        </Button>
      </div>

      {/* Profile Info */}
      <div className="p-6">
        <div className="flex items-start gap-6">
          <Avatar className="w-24 h-24 ring-4 ring-white/10">
            <AvatarImage src={user.avatar} alt={user.displayName} />
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-2xl font-bold">
              {user.displayName[0]}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-2xl font-bold">{user.displayName}</h2>
              {user.verified && (
                <Badge variant="secondary" className="bg-blue-500 hover:bg-blue-600 text-white">
                  ✓
                </Badge>
              )}
            </div>

            <p className="text-gray-300 mb-4">{user.bio}</p>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-4">
              <div className="text-center">
                <div className="text-xl font-bold">{formatNumber(user.followers)}</div>
                <div className="text-sm text-gray-400">Подписчиков</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">{formatNumber(user.following)}</div>
                <div className="text-sm text-gray-400">Подписок</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold">{formatNumber(user.likes)}</div>
                <div className="text-sm text-gray-400">Лайков</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {isOwnProfile ? (
                <>
                  <Button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white">
                    <Settings className="w-4 h-4 mr-2" />
                    Настройки
                  </Button>
                  <Button variant="outline" className="px-4 border-gray-600 text-white hover:bg-gray-700">
                    <Share className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleFollow}
                    className={`flex-1 ${
                      isFollowing 
                        ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                        : 'bg-red-500 hover:bg-red-600 text-white'
                    }`}
                  >
                    {isFollowing ? (
                      'Подписка оформлена'
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Подписаться
                      </>
                    )}
                  </Button>
                  <Button variant="outline" className="px-4 border-gray-600 text-white hover:bg-gray-700">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="px-4 border-gray-600 text-white hover:bg-gray-700">
                    <Share className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full bg-black border-b border-gray-800 rounded-none h-12">
          <TabsTrigger value="videos" className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none">
            <Grid className="w-4 h-4 mr-2" />
            Видео
          </TabsTrigger>
          <TabsTrigger value="liked" className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none">
            <Heart className="w-4 h-4 mr-2" />
            Понравившиеся
          </TabsTrigger>
          {isOwnProfile && (
            <TabsTrigger value="saved" className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none">
              <Bookmark className="w-4 h-4 mr-2" />
              Сохраненные
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="videos" className="p-2">
          <div className="grid grid-cols-3 gap-1">
            {mockUserVideos.map((video) => (
              <div key={video.id} className="relative aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="flex items-center justify-between text-white text-xs">
                    <span>{formatNumber(video.views)}</span>
                    <span>{video.duration}s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="liked" className="p-6">
          <div className="text-center text-gray-400">
            <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">Понравившиеся видео</h3>
            <p className="text-sm">Видео, которые вам понравились, появятся здесь</p>
          </div>
        </TabsContent>

        {isOwnProfile && (
          <TabsContent value="saved" className="p-6">
            <div className="text-center text-gray-400">
              <Bookmark className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">Сохраненные видео</h3>
              <p className="text-sm">Сохраненные видео будут показаны здесь</p>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default ProfilePage;