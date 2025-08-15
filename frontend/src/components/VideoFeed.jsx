import React, { useState, useEffect, useCallback } from 'react';
import VideoCard from './VideoCard';
import { mockVideos } from '../mock/data';

const VideoFeed = ({ onUserClick, onCommentClick }) => {
  const [videos, setVideos] = useState(mockVideos);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const loadMoreVideos = useCallback(() => {
    if (isLoading) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Add more mock videos by cycling through existing ones
      const moreVideos = mockVideos.map((video, index) => ({
        ...video,
        id: video.id + videos.length + index + 1,
        likes: video.likes + Math.floor(Math.random() * 1000),
        views: video.views + Math.floor(Math.random() * 10000),
      }));
      setVideos(prev => [...prev, ...moreVideos]);
      setIsLoading(false);
    }, 1000);
  }, [videos.length, isLoading]);

  useEffect(() => {
    const videoFeedContainer = document.querySelector('.video-feed-container');
    if (!videoFeedContainer) return;

    const handleScroll = () => {
      const containerRect = videoFeedContainer.getBoundingClientRect();
      const videoElements = videoFeedContainer.querySelectorAll('[data-video-index]');
      let newCurrentIndex = 0;

      videoElements.forEach((element, index) => {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top >= containerRect.top && rect.top < containerRect.top + containerRect.height / 2;
        
        if (isVisible) {
          newCurrentIndex = index;
        }
      });

      setCurrentVideoIndex(newCurrentIndex);

      // Load more videos when near the end
      if (newCurrentIndex >= videos.length - 2) {
        loadMoreVideos();
      }
    };

    const throttledScroll = throttle(handleScroll, 100);
    videoFeedContainer.addEventListener('scroll', throttledScroll, { passive: true });
    
    // Initial call to set current video
    handleScroll();

    return () => videoFeedContainer.removeEventListener('scroll', throttledScroll);
  }, [videos.length, loadMoreVideos]);

  const throttle = (func, limit) => {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  return (
    <div className="video-feed-container h-screen overflow-y-scroll snap-y snap-mandatory">
      {videos.map((video, index) => (
        <div 
          key={video.id} 
          data-video-index={index} 
          className="video-item h-screen w-full snap-start snap-always flex-shrink-0"
        >
          <VideoCard
            video={video}
            isVisible={index === currentVideoIndex}
            onUserClick={onUserClick}
            onCommentClick={onCommentClick}
          />
        </div>
      ))}
      
      {isLoading && (
        <div className="video-item h-screen flex items-center justify-center bg-black snap-start">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      )}
    </div>
  );
};

export default VideoFeed;