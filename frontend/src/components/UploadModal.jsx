import React, { useState, useRef } from 'react';
import { X, Upload, Video, Music, Camera, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Progress } from './ui/progress';

const UploadModal = ({ isOpen, onClose }) => {
  const [uploadStep, setUploadStep] = useState('select'); // select, upload, details
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [videoDetails, setVideoDetails] = useState({
    title: '',
    description: '',
    tags: '',
    privacy: 'public'
  });
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStep('upload');
      simulateUpload();
    }
  };

  const simulateUpload = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setUploadStep('details');
        }, 500);
      }
    }, 300);
  };

  const handlePublish = () => {
    // Simulate publishing
    console.log('Publishing video:', {
      file: selectedFile,
      details: videoDetails
    });
    
    // Reset and close
    setUploadStep('select');
    setSelectedFile(null);
    setUploadProgress(0);
    setVideoDetails({
      title: '',
      description: '',
      tags: '',
      privacy: 'public'
    });
    onClose();
  };

  const resetUpload = () => {
    setUploadStep('select');
    setSelectedFile(null);
    setUploadProgress(0);
    setVideoDetails({
      title: '',
      description: '',
      tags: '',
      privacy: 'public'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-black rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            {uploadStep !== 'select' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetUpload}
                className="text-gray-400 hover:text-white p-2"
              >
                ←
              </Button>
            )}
            <h2 className="text-lg font-semibold text-white">
              {uploadStep === 'select' && 'Создать видео'}
              {uploadStep === 'upload' && 'Загрузка видео'}
              {uploadStep === 'details' && 'Детали видео'}
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          {uploadStep === 'select' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Поделитесь своим творчеством
                </h3>
                <p className="text-gray-400 text-sm">
                  Загрузите видео и поделитесь им с миллионами людей
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white h-12"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Загрузить видео
                </Button>

                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant="outline"
                    className="h-20 flex-col border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800"
                  >
                    <Camera className="w-6 h-6 mb-1" />
                    <span className="text-xs">Камера</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="h-20 flex-col border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800"
                  >
                    <ImageIcon className="w-6 h-6 mb-1" />
                    <span className="text-xs">Фото</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="h-20 flex-col border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800"
                  >
                    <Music className="w-6 h-6 mb-1" />
                    <span className="text-xs">Аудио</span>
                  </Button>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          )}

          {uploadStep === 'upload' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Загружаем ваше видео...
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {selectedFile?.name}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Прогресс</span>
                  <span className="text-white">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="w-full" />
              </div>

              <div className="text-center text-xs text-gray-400">
                Пожалуйста, не закрывайте это окно до завершения загрузки
              </div>
            </div>
          )}

          {uploadStep === 'details' && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Видео загружено!
                </h3>
                <p className="text-gray-400 text-sm">
                  Добавьте описание и опубликуйте
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-white">Название</Label>
                  <Input
                    id="title"
                    value={videoDetails.title}
                    onChange={(e) => setVideoDetails({...videoDetails, title: e.target.value})}
                    placeholder="Введите название видео..."
                    className="mt-1 bg-gray-900 border-gray-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-white">Описание</Label>
                  <Textarea
                    id="description"
                    value={videoDetails.description}
                    onChange={(e) => setVideoDetails({...videoDetails, description: e.target.value})}
                    placeholder="Расскажите о своем видео..."
                    className="mt-1 bg-gray-900 border-gray-700 text-white resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="tags" className="text-white">Хештеги</Label>
                  <Input
                    id="tags"
                    value={videoDetails.tags}
                    onChange={(e) => setVideoDetails({...videoDetails, tags: e.target.value})}
                    placeholder="#тег1 #тег2 #тег3"
                    className="mt-1 bg-gray-900 border-gray-700 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={resetUpload}
                  className="flex-1 border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800"
                >
                  Отмена
                </Button>
                <Button
                  onClick={handlePublish}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white"
                >
                  Опубликовать
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadModal;