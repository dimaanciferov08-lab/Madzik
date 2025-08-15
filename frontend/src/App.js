import React, { useState, useEffect } from 'react';
import './App.css';
import { Toaster } from './components/ui/toaster';
import VideoFeed from './components/VideoFeed';
import Navigation from './components/Navigation';
import ProfilePage from './components/ProfilePage';
import SearchPage from './components/SearchPage';
import CommentModal from './components/CommentModal';
import UploadModal from './components/UploadModal';
import { mockUsers } from './mock/data';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [currentUser] = useState(mockUsers[0]); // Mock current user

  // Handle scroll behavior for video feed
  useEffect(() => {
    if (activeTab === 'home') {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.scrollSnapType = 'none';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.scrollSnapType = 'none';
    }

    return () => {
      document.body.style.overflow = 'auto';
      document.documentElement.style.scrollSnapType = 'none';
    };
  }, [activeTab]);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setActiveTab('profile');
  };

  const handleCommentClick = (video) => {
    setSelectedVideo(video);
    setShowCommentModal(true);
  };

  const handleVideoClick = (video) => {
    // Navigate to video view (for now, just scroll to home)
    setActiveTab('home');
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedUser(null);
  };

  const handleBackToHome = () => {
    setActiveTab('home');
    setSelectedUser(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <VideoFeed
            onUserClick={handleUserClick}
            onCommentClick={handleCommentClick}
          />
        );
      
      case 'search':
        return (
          <div className="page-content">
            <SearchPage
              onUserClick={handleUserClick}
              onVideoClick={handleVideoClick}
            />
          </div>
        );
      
      case 'profile':
        if (selectedUser) {
          return (
            <div className="page-content">
              <ProfilePage
                user={selectedUser}
                onBack={handleBackToHome}
                isOwnProfile={selectedUser.id === currentUser.id}
              />
            </div>
          );
        } else {
          return (
            <div className="page-content">
              <ProfilePage
                user={currentUser}
                onBack={handleBackToHome}
                isOwnProfile={true}
              />
            </div>
          );
        }
      
      case 'notifications':
        return (
          <div className="page-content min-h-screen bg-black text-white pb-20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🔔</div>
              <h2 className="text-xl font-semibold mb-2">Уведомления</h2>
              <p className="text-gray-400">Здесь будут отображаться ваши уведомления</p>
            </div>
          </div>
        );
      
      default:
        return (
          <VideoFeed
            onUserClick={handleUserClick}
            onCommentClick={handleCommentClick}
          />
        );
    }
  };

  return (
    <div className="App bg-black min-h-screen">
      {/* Main Content */}
      <main className="relative">
        {renderContent()}
      </main>

      {/* Navigation */}
      <Navigation
        activeTab={activeTab}
        onTabChange={handleTabChange}
        currentUser={currentUser}
        onUploadClick={handleUploadClick}
      />

      {/* Modals */}
      <CommentModal
        video={selectedVideo}
        isOpen={showCommentModal}
        onClose={() => {
          setShowCommentModal(false);
          setSelectedVideo(null);
        }}
      />

      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}

export default App;