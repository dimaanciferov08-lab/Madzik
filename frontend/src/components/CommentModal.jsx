import React, { useState } from 'react';
import { X, Heart, Send, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { mockComments, formatNumber } from '../mock/data';

const CommentModal = ({ video, isOpen, onClose }) => {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(mockComments.filter(c => c.videoId === video?.id) || []);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      videoId: video.id,
      userId: 1,
      user: {
        id: 1,
        username: "current_user",
        displayName: "Вы",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      },
      text: newComment,
      likes: 0,
      createdAt: new Date().toISOString(),
      replies: []
    };

    setComments([...comments, comment]);
    setNewComment('');
  };

  const handleLikeComment = (commentId) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId 
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ));
  };

  if (!isOpen || !video) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end">
      <div className="w-full bg-black rounded-t-3xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-white">
            Комментарии ({formatNumber(comments.length)})
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Comments List */}
        <ScrollArea className="flex-1 px-4">
          <div className="space-y-4 py-4">
            {comments.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>Пока нет комментариев</p>
                <p className="text-sm mt-2">Будьте первым, кто оставит комментарий!</p>
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={comment.user.avatar} alt={comment.user.displayName} />
                      <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm font-bold">
                        {comment.user.displayName[0]}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-medium text-sm">@{comment.user.username}</span>
                        <span className="text-gray-400 text-xs">
                          {new Date(comment.createdAt).toLocaleDateString('ru-RU')}
                        </span>
                      </div>
                      <p className="text-white text-sm leading-relaxed break-words">
                        {comment.text}
                      </p>
                      
                      <div className="flex items-center gap-4 mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLikeComment(comment.id)}
                          className="text-gray-400 hover:text-white p-0 h-auto"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          <span className="text-xs">{comment.likes || 0}</span>
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-400 hover:text-white p-0 h-auto text-xs"
                        >
                          Ответить
                        </Button>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-1 flex-shrink-0"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-11 space-y-3">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="flex items-start gap-3">
                          <Avatar className="w-6 h-6 flex-shrink-0">
                            <AvatarImage src={reply.user.avatar} alt={reply.user.displayName} />
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-xs font-bold">
                              {reply.user.displayName[0]}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-white font-medium text-sm">@{reply.user.username}</span>
                              <span className="text-gray-400 text-xs">
                                {new Date(reply.createdAt).toLocaleDateString('ru-RU')}
                              </span>
                            </div>
                            <p className="text-white text-sm leading-relaxed break-words">
                              {reply.text}
                            </p>
                            
                            <div className="flex items-center gap-4 mt-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-gray-400 hover:text-white p-0 h-auto"
                              >
                                <Heart className="w-3 h-3 mr-1" />
                                <span className="text-xs">{reply.likes || 0}</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Comment Input */}
        <div className="p-4 border-t border-gray-800">
          <form onSubmit={handleSubmitComment} className="flex items-center gap-3">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" alt="Вы" />
              <AvatarFallback className="bg-gradient-to-br from-green-500 to-blue-500 text-white text-sm font-bold">
                В
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 relative">
              <Input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Добавить комментарий..."
                className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 pr-12"
              />
              
              <Button
                type="submit"
                disabled={!newComment.trim()}
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-blue-500 hover:text-blue-400 disabled:text-gray-500 p-1"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CommentModal;