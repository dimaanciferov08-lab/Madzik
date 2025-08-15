// Mock data for TikTok clone
export const mockUsers = [
  {
    id: 1,
    username: "alex_creator",
    displayName: "Алексей",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    verified: true,
    followers: 125000,
    following: 342,
    likes: 2500000,
    bio: "Создатель контента 🎬 | Москва"
  },
  {
    id: 2,
    username: "maria_dance",
    displayName: "Мария",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b29c?w=150&h=150&fit=crop&crop=face",
    verified: false,
    followers: 85000,
    following: 156,
    likes: 1200000,
    bio: "Танцы - моя жизнь 💃 | Спб"
  },
  {
    id: 3,
    username: "dima_comedy",
    displayName: "Дима",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    verified: true,
    followers: 200000,
    following: 89,
    likes: 3100000,
    bio: "Юморист 😂 | Комедийные скетчи"
  },
  {
    id: 4,
    username: "lena_cooking",
    displayName: "Елена",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    verified: false,
    followers: 150000,
    following: 203,
    likes: 1800000,
    bio: "Кулинарные рецепты 👩‍🍳 | Быстро и вкусно"
  }
];

export const mockVideos = [
  {
    id: 1,
    userId: 1,
    user: mockUsers[0],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=600&fit=crop",
    title: "Утренняя мотивация! 💪",
    description: "Как начать день правильно #мотивация #утро #продуктивность",
    likes: 15420,
    comments: 342,
    shares: 89,
    views: 125000,
    duration: 15,
    createdAt: "2024-01-15T10:30:00Z",
    tags: ["мотивация", "утро", "продуктивность"],
    isLiked: false,
    isFollowed: false,
    mood: "energetic",
    reactions: {
      love: 1240,
      fire: 890,
      perfect: 567,
      wow: 234
    }
  },
  {
    id: 2,
    userId: 2,
    user: mockUsers[1],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1594736797933-d0b22787d16b?w=400&h=600&fit=crop",
    title: "Новый танец! 🔥",
    description: "Учимся танцевать вместе! Лайк если получилось 😍 #танцы #обучение #тренд",
    likes: 28900,
    comments: 756,
    shares: 156,
    views: 280000,
    duration: 23,
    createdAt: "2024-01-14T16:45:00Z",
    tags: ["танцы", "обучение", "тренд"],
    isLiked: true,
    isFollowed: true,
    mood: "energetic",
    reactions: {
      fire: 2100,
      love: 1800,
      perfect: 1200,
      wow: 890
    }
  },
  {
    id: 3,
    userId: 3,
    user: mockUsers[2],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop",
    title: "Когда заказал доставку 😂",
    description: "Реальная история! Кто-то узнал себя? #юмор #доставка #жизнь",
    likes: 45200,
    comments: 1203,
    shares: 284,
    views: 520000,
    duration: 18,
    createdAt: "2024-01-13T20:15:00Z",
    tags: ["юмор", "доставка", "жизнь"],
    isLiked: false,
    isFollowed: false,
    mood: "funny",
    reactions: {
      laugh: 3200,
      love: 1800,
      perfect: 945,
      fire: 678
    }
  },
  {
    id: 4,
    userId: 4,
    user: mockUsers[3],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=600&fit=crop",
    title: "Паста за 5 минут! 🍝",
    description: "Простой рецепт для занятых! Сохраняйте в закладки #рецепт #паста #быстро",
    likes: 32100,
    comments: 892,
    shares: 187,
    views: 390000,
    duration: 27,
    createdAt: "2024-01-12T14:20:00Z",
    tags: ["рецепт", "паста", "быстро"],
    isLiked: true,
    isFollowed: false,
    mood: "chill",
    reactions: {
      love: 2100,
      perfect: 1456,
      fire: 890,
      wow: 567
    }
  },
  {
    id: 5,
    userId: 1,
    user: mockUsers[0],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=400&h=600&fit=crop",
    title: "Секреты успеха 🎯",
    description: "То, что никто не расскажет о достижении целей #успех #мотивация #лайфхаки",
    likes: 19800,
    comments: 445,
    shares: 98,
    views: 185000,
    duration: 21,
    createdAt: "2024-01-11T12:00:00Z",
    tags: ["успех", "мотивация", "лайфхаки"],
    isLiked: false,
    isFollowed: false,
    mood: "mysterious",
    reactions: {
      thinking: 1200,
      perfect: 890,
      love: 567,
      wow: 345
    }
  }
];

export const mockComments = [
  {
    id: 1,
    videoId: 1,
    userId: 2,
    user: mockUsers[1],
    text: "Супер мотивация! Спасибо за контент 🔥",
    likes: 12,
    createdAt: "2024-01-15T11:00:00Z",
    replies: []
  },
  {
    id: 2,
    videoId: 1,
    userId: 3,
    user: mockUsers[2],
    text: "Именно то, что нужно было услышать утром!",
    likes: 8,
    createdAt: "2024-01-15T11:15:00Z",
    replies: []
  },
  {
    id: 3,
    videoId: 2,
    userId: 1,
    user: mockUsers[0],
    text: "Невероятно! У тебя талант 😍",
    likes: 25,
    createdAt: "2024-01-14T17:00:00Z",
    replies: [
      {
        id: 31,
        userId: 2,
        user: mockUsers[1],
        text: "Спасибо большое! ❤️",
        likes: 5,
        createdAt: "2024-01-14T17:30:00Z"
      }
    ]
  }
];

export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'М';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'К';
  }
  return num.toString();
};

export const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};