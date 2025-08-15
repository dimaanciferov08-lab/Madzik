import React, { useState } from 'react';
import { Search, TrendingUp, Hash, User, X } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { mockUsers, mockVideos, formatNumber } from '../mock/data';

const SearchPage = ({ onUserClick, onVideoClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const trendingHashtags = [
    { tag: 'танцы', count: 2300000, growth: '+15%' },
    { tag: 'рецепты', count: 1800000, growth: '+22%' },
    { tag: 'юмор', count: 3100000, growth: '+8%' },
    { tag: 'мотивация', count: 950000, growth: '+31%' },
    { tag: 'природа', count: 720000, growth: '+18%' },
    { tag: 'спорт', count: 1200000, growth: '+12%' },
    { tag: 'путешествия', count: 680000, growth: '+25%' },
    { tag: 'дети', count: 1500000, growth: '+19%' }
  ];

  const recentSearches = [
    'танцы',
    'рецепты быстро',
    'мотивация утром',
    'комедия',
    'природа россия'
  ];

  const handleSearch = (query) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }

    // Mock search results
    const userResults = mockUsers.filter(user => 
      user.username.toLowerCase().includes(query.toLowerCase()) ||
      user.displayName.toLowerCase().includes(query.toLowerCase()) ||
      user.bio.toLowerCase().includes(query.toLowerCase())
    );

    const videoResults = mockVideos.filter(video =>
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase()) ||
      video.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );

    const hashtagResults = trendingHashtags.filter(hashtag =>
      hashtag.tag.toLowerCase().includes(query.toLowerCase())
    );

    setSearchResults({
      users: userResults,
      videos: videoResults,
      hashtags: hashtagResults,
      query: query
    });
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const handleHashtagClick = (hashtag) => {
    setSearchQuery(`#${hashtag}`);
    handleSearch(`#${hashtag}`);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-black border-b border-gray-800 p-4 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleSearch(e.target.value);
            }}
            placeholder="Поиск видео, пользователей, хештегов..."
            className="pl-11 pr-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 h-12"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {!searchResults ? (
          /* No Search - Show Trending and Recent */
          <div className="space-y-6">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Недавние поиски</h2>
                <div className="space-y-2">
                  {recentSearches.map((search, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      onClick={() => {
                        setSearchQuery(search);
                        handleSearch(search);
                      }}
                      className="w-full justify-start text-left text-gray-300 hover:text-white hover:bg-gray-800 p-3"
                    >
                      <Search className="w-4 h-4 mr-3 text-gray-500" />
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Hashtags */}
            <div>
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-red-500" />
                Популярные хештеги
              </h2>
              <div className="space-y-3">
                {trendingHashtags.map((hashtag, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={() => handleHashtagClick(hashtag.tag)}
                    className="w-full justify-between text-left hover:bg-gray-800 p-4"
                  >
                    <div className="flex items-center">
                      <Hash className="w-5 h-5 mr-3 text-gray-400" />
                      <div>
                        <div className="text-white font-medium">#{hashtag.tag}</div>
                        <div className="text-gray-400 text-sm">
                          {formatNumber(hashtag.count)} видео
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                      {hashtag.growth}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Search Results */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Результаты для "{searchResults.query}"
              </h2>
              <Button variant="ghost" size="sm" onClick={clearSearch} className="text-gray-400">
                Очистить
              </Button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {['all', 'users', 'videos', 'hashtags'].map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap ${
                    activeTab === tab 
                      ? 'bg-white text-black hover:bg-gray-200' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab === 'all' && 'Все'}
                  {tab === 'users' && `Пользователи (${searchResults.users.length})`}
                  {tab === 'videos' && `Видео (${searchResults.videos.length})`}
                  {tab === 'hashtags' && `Хештеги (${searchResults.hashtags.length})`}
                </Button>
              ))}
            </div>

            {/* Users Results */}
            {(activeTab === 'all' || activeTab === 'users') && searchResults.users.length > 0 && (
              <div>
                {activeTab === 'all' && <h3 className="font-medium mb-3">Пользователи</h3>}
                <div className="space-y-3">
                  {searchResults.users.slice(0, activeTab === 'all' ? 3 : undefined).map((user) => (
                    <Button
                      key={user.id}
                      variant="ghost"
                      onClick={() => onUserClick(user)}
                      className="w-full justify-start text-left hover:bg-gray-800 p-4"
                    >
                      <Avatar className="w-12 h-12 mr-4">
                        <AvatarImage src={user.avatar} alt={user.displayName} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold">
                          {user.displayName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white">@{user.username}</span>
                          {user.verified && (
                            <Badge variant="secondary" className="bg-blue-500 text-white text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <div className="text-gray-400 text-sm">
                          {user.displayName} • {formatNumber(user.followers)} подписчиков
                        </div>
                        <div className="text-gray-400 text-xs line-clamp-1">
                          {user.bio}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Videos Results */}
            {(activeTab === 'all' || activeTab === 'videos') && searchResults.videos.length > 0 && (
              <div>
                {activeTab === 'all' && <h3 className="font-medium mb-3">Видео</h3>}
                <div className="grid grid-cols-3 gap-2">
                  {searchResults.videos.slice(0, activeTab === 'all' ? 6 : undefined).map((video) => (
                    <div 
                      key={video.id} 
                      className="relative aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden cursor-pointer"
                      onClick={() => onVideoClick(video)}
                    >
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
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
              </div>
            )}

            {/* Hashtags Results */}
            {(activeTab === 'all' || activeTab === 'hashtags') && searchResults.hashtags.length > 0 && (
              <div>
                {activeTab === 'all' && <h3 className="font-medium mb-3">Хештеги</h3>}
                <div className="space-y-2">
                  {searchResults.hashtags.slice(0, activeTab === 'all' ? 3 : undefined).map((hashtag, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      onClick={() => handleHashtagClick(hashtag.tag)}
                      className="w-full justify-start text-left hover:bg-gray-800 p-3"
                    >
                      <Hash className="w-5 h-5 mr-3 text-gray-400" />
                      <div>
                        <div className="text-white font-medium">#{hashtag.tag}</div>
                        <div className="text-gray-400 text-sm">
                          {formatNumber(hashtag.count)} видео
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {searchResults.users.length === 0 && searchResults.videos.length === 0 && searchResults.hashtags.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Ничего не найдено</h3>
                <p className="text-sm">Попробуйте изменить поисковый запрос</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;