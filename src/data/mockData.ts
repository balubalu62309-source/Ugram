import { User, Chat, Message, Post, Story, Reel, CreatorStats, ReportTicket, TableSchema } from '../types';

export const CURRENT_USER: User = {
  id: 'user_me',
  username: 'alex_verse',
  displayName: 'Alex Verse',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  coverPhoto: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  bio: 'Building the future of social communication 🚀 Creator, Tech Enthusiast, and Dreamer.',
  isVerified: true,
  followersCount: 12400,
  followingCount: 382,
  privacy: 'public',
  twoFactorEnabled: true,
};

export const MOCK_USERS: User[] = [
  {
    id: 'user_elena',
    username: 'elena_travels',
    displayName: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    bio: 'Wandering the planet 🗺️ Documenting beauty one frame at a time.',
    followersCount: 89300,
    followingCount: 450,
    privacy: 'public',
    isVerified: true,
  },
  {
    id: 'user_marcus',
    username: 'marcus_fit',
    displayName: 'Marcus Sterling',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    bio: 'No limits ⚡ Fitness coach & high-performance athlete. Fueling your fire.',
    followersCount: 45000,
    followingCount: 210,
    privacy: 'public',
  },
  {
    id: 'user_crypto',
    username: 'crypto_champ',
    displayName: 'Crypto Champ',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    bio: 'Web3 & Decentralization. Smart contracts, tech hacks, and market analysis.',
    followersCount: 154000,
    followingCount: 18,
    privacy: 'public',
    isVerified: true,
  },
  {
    id: 'user_sophia',
    username: 'sophia_chef',
    displayName: 'Chef Sophia',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    bio: 'Culinary arts and custom pastries 🍰 Making food art daily.',
    followersCount: 23100,
    followingCount: 890,
    privacy: 'public',
  },
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat_elena',
    type: 'one-to-one',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    isEncrypted: true,
    isPinned: true,
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: 'chat_marcus',
    type: 'one-to-one',
    name: 'Marcus Sterling',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    isEncrypted: false,
    isPinned: false,
    unreadCount: 0,
    isOnline: false,
  },
  {
    id: 'chat_group_hq',
    type: 'group',
    name: 'ConnectVerse Team 🚀',
    avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=150&q=80',
    isEncrypted: true,
    isPinned: true,
    unreadCount: 0,
    typingUser: 'Marcus',
  },
  {
    id: 'chat_chan_trends',
    type: 'channel',
    name: 'ConnectVerse Global Announcements',
    avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=150&q=80',
    isEncrypted: false,
    isPinned: false,
    unreadCount: 5,
  }
];

export const INITIAL_MESSAGES: Message[] = [
  // Elena
  {
    id: 'm1',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Hey Alex! Did you review the UI designs for the short video reel overlay?',
    timestamp: '2026-06-23T14:30:00Z',
    type: 'text',
    isRead: true,
  },
  {
    id: 'm2',
    chatId: 'chat_elena',
    senderId: 'user_me',
    text: 'Yes! They look ultra-clean. I love the side action buttons and the smooth swipe-up animation.',
    timestamp: '2026-06-23T14:32:00Z',
    type: 'text',
    isRead: true,
  },
  {
    id: 'm3',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Awesome. I sent over the updated asset files. Let me know what you think!',
    timestamp: '2026-06-23T14:33:00Z',
    type: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    isRead: false,
  },
  {
    id: 'm4',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Here is my voice memo on the feedback from early alpha testers:',
    timestamp: '2026-06-23T14:34:00Z',
    type: 'voice',
    audioDuration: 34,
    isRead: false,
  },

  // Marcus
  {
    id: 'm5',
    chatId: 'chat_marcus',
    senderId: 'user_marcus',
    text: 'Hey bro, are we hitting the gym today? High intensity chest day scheduled.',
    timestamp: '2026-06-23T10:00:00Z',
    type: 'text',
    isRead: true,
  },
  {
    id: 'm6',
    chatId: 'chat_marcus',
    senderId: 'user_me',
    text: 'Absolutely, sign me up! I’ll meet you there around 6 PM.',
    timestamp: '2026-06-23T10:15:00Z',
    type: 'text',
    isRead: true,
  },

  // Group HQ
  {
    id: 'm7',
    chatId: 'chat_group_hq',
    senderId: 'user_crypto',
    text: 'Just deployed the updated AI content moderation pipeline on the staging environment.',
    timestamp: '2026-06-23T16:00:00Z',
    type: 'text',
    isRead: true,
  },
  {
    id: 'm8',
    chatId: 'chat_group_hq',
    senderId: 'user_elena',
    text: 'Nice! Does it support real-time voice-to-text safety screening?',
    timestamp: '2026-06-23T16:02:00Z',
    type: 'text',
    isRead: true,
  },

  // Channel
  {
    id: 'm9',
    chatId: 'chat_chan_trends',
    senderId: 'user_me',
    text: '📢 WELCOME TO THE CONNECTVERSE REVOLUTION! Today, we officially roll out version 1.2 with decentralized end-to-end encryption toggles, real-time audio streams, and automated AI subtitles. Let us build the ultimate network together!',
    timestamp: '2026-06-22T09:00:00Z',
    type: 'text',
    isRead: true,
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_1',
    userId: 'user_elena',
    username: 'elena_travels',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    media: [
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
    ],
    caption: 'Sunset over the gondolas in Venice. Swipe to see the beautiful ocean views. Grateful to travel and capture these breathtaking locations! 🌅🇮🇹',
    location: 'Venice, Italy',
    hashtags: ['travel', 'venice', 'gondola', 'wanderlust', 'sunset'],
    likes: 1243,
    hasLiked: false,
    comments: [
      {
        id: 'c1',
        username: 'alex_verse',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        text: 'This looks absolutely unreal, Elena! Venice is magical.',
        timestamp: '2026-06-23T15:00:00Z',
      },
      {
        id: 'c2',
        username: 'marcus_fit',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        text: 'Insane views! Keep grinding and traveling.',
        timestamp: '2026-06-23T15:10:00Z',
      }
    ],
    timestamp: '2026-06-23T13:20:00Z',
    isSaved: false,
  },
  {
    id: 'post_2',
    userId: 'user_marcus',
    username: 'marcus_fit',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    media: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
    ],
    caption: 'Consistency beats talent every single day of the week. No excuses, no shortcuts. Push your boundaries and watch what happens. Let’s crush this Tuesday! 💪🔥',
    location: 'Gold’s Gym Elite',
    hashtags: ['fitness', 'motivation', 'workout', 'gains', 'noexcuses'],
    likes: 854,
    hasLiked: true,
    comments: [
      {
        id: 'c3',
        username: 'sophia_chef',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
        text: 'Pure motivation Marcus! Still waiting on the macro recipes though haha.',
        timestamp: '2026-06-23T11:45:00Z',
      }
    ],
    timestamp: '2026-06-23T11:00:00Z',
    isSaved: true,
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story_elena',
    userId: 'user_elena',
    username: 'elena_travels',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    media: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&h=1000&fit=crop&q=80',
    timestamp: '2026-06-23T18:00:00Z',
    expiresAt: '2026-06-24T18:00:00Z',
    replies: [
      { username: 'alex_verse', text: 'Where is this trail?' }
    ]
  },
  {
    id: 'story_marcus',
    userId: 'user_marcus',
    username: 'marcus_fit',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    media: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&h=1000&fit=crop&q=80',
    timestamp: '2026-06-23T20:00:00Z',
    expiresAt: '2026-06-24T20:00:00Z',
    replies: []
  },
  {
    id: 'story_sophia',
    userId: 'user_sophia',
    username: 'sophia_chef',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    media: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&h=1000&fit=crop&q=80',
    timestamp: '2026-06-23T21:10:00Z',
    expiresAt: '2026-06-24T21:10:00Z',
    replies: []
  }
];

export const INITIAL_REELS: Reel[] = [
  {
    id: 'reel_1',
    userId: 'user_marcus',
    username: 'marcus_fit',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-holding-dumbbells-in-gym-42171-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80',
    caption: 'Unlocking raw athletic explosive power. 10 reps of clean high pulls. Focus on form, drive with your hips! ⚡😤',
    musicTitle: 'Phonk Gym Beats Extreme',
    likes: 42300,
    hasLiked: false,
    shares: 1200,
    commentsCount: 345,
    giftsCount: 88,
  },
  {
    id: 'reel_2',
    userId: 'user_elena',
    username: 'elena_travels',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-scenic-drone-shot-of-the-swiss-alps-42340-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80',
    caption: 'Diving deep into the pristine Swiss mountain valleys. No filter can ever capture this raw beauty. Who wants to come here? 🏔️🌲',
    musicTitle: 'Ethereal Forest Strings (Acoustic)',
    likes: 129400,
    hasLiked: true,
    shares: 24500,
    commentsCount: 1890,
    giftsCount: 412,
  },
  {
    id: 'reel_3',
    userId: 'user_crypto',
    username: 'crypto_champ',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-financial-graphics-on-computer-screen-42353-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=300&q=80',
    caption: 'Breaking down the massive blockchain upgrades launching this quarter. What this means for transaction throughput and GAS fees. Watch closely! 📊💡',
    musicTitle: 'Cyberpunk Electronic Synthwave',
    likes: 18400,
    hasLiked: false,
    shares: 890,
    commentsCount: 120,
    giftsCount: 14,
  }
];

export const INITIAL_CREATOR_STATS: CreatorStats = {
  totalViews: 384500,
  totalLikes: 190200,
  totalShares: 26590,
  monthlyEarnings: 4210.50,
  subscribersCount: 1240,
  viewsHistory: [
    { name: 'Jan', views: 45000, earnings: 510 },
    { name: 'Feb', views: 58000, earnings: 620 },
    { name: 'Mar', views: 72000, earnings: 780 },
    { name: 'Apr', views: 95000, earnings: 1040 },
    { name: 'May', views: 120000, earnings: 1320 },
    { name: 'Jun', views: 154000, earnings: 1850 },
  ]
};

export const INITIAL_REPORTS: ReportTicket[] = [
  {
    id: 'rep_1',
    reportedId: 'post_2',
    type: 'post',
    reason: 'Unverified claims',
    reporter: 'fitness_purist_92',
    status: 'pending',
    timestamp: '2026-06-23T19:30:00Z',
    contentSnippet: 'Consistency beats talent every single day...',
  },
  {
    id: 'rep_2',
    reportedId: 'user_crypto',
    type: 'user',
    reason: 'Potential cryptocurrency spam promotions',
    reporter: 'safety_first_moderator',
    status: 'pending',
    timestamp: '2026-06-23T21:00:00Z',
    contentSnippet: 'Bio: Web3 & Decentralization. Smart contracts, tech hacks...',
  }
];

export const DB_SCHEMAS: TableSchema[] = [
  {
    name: 'users',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY, DEFAULT gen_random_uuid()', description: 'Unique user identifier' },
      { name: 'username', type: 'VARCHAR(30)', constraints: 'UNIQUE, NOT NULL', description: 'Unique user handle' },
      { name: 'display_name', type: 'VARCHAR(80)', constraints: 'NOT NULL', description: 'Public facing custom name' },
      { name: 'email', type: 'VARCHAR(254)', constraints: 'UNIQUE, NOT NULL', description: 'User login email address' },
      { name: 'password_hash', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'Salted & encrypted bcrypt password' },
      { name: 'phone_number', type: 'VARCHAR(20)', constraints: 'UNIQUE', description: 'SMS authentication destination' },
      { name: 'avatar_url', type: 'VARCHAR(1000)', description: 'S3 public bucket path to avatar' },
      { name: 'cover_url', type: 'VARCHAR(1000)', description: 'S3 public bucket path to cover photo' },
      { name: 'bio', type: 'TEXT', description: 'Short custom self summary' },
      { name: 'is_verified', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Account verified seal flag' },
      { name: 'two_factor_secret', type: 'VARCHAR(128)', description: 'TOTP Google Authenticator secret key' },
      { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Account registration date' },
    ]
  },
  {
    name: 'chats',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Unique chat session identifier' },
      { name: 'type', type: 'VARCHAR(15)', constraints: 'NOT NULL (one-to-one, group, channel)', description: 'Scope architecture limiters' },
      { name: 'name', type: 'VARCHAR(100)', description: 'Group or Channel name; null for DM' },
      { name: 'avatar_url', type: 'VARCHAR(1000)', description: 'Group icon identifier' },
      { name: 'is_encrypted', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Signals Signal E2E double-ratchet mode' },
      { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Creation timestamp' }
    ]
  },
  {
    name: 'messages',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Unique message record ID' },
      { name: 'chat_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES chats(id) ON DELETE CASCADE', description: 'Destination chat' },
      { name: 'sender_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'Author of content' },
      { name: 'content_text', type: 'TEXT', description: 'Encrypted or plaintext message body' },
      { name: 'media_type', type: 'VARCHAR(15)', constraints: 'NOT NULL (text, image, voice, file)', description: 'Media parsing directive' },
      { name: 'media_url', type: 'VARCHAR(1000)', description: 'Asset route path' },
      { name: 'voice_duration_sec', type: 'INTEGER', description: 'Duration of recorded audio' },
      { name: 'reaction_emoji', type: 'VARCHAR(10)', description: 'Last active user reaction' },
      { name: 'is_read', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Read receipt state marker' },
      { name: 'is_disappearing', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Self destruct indicator' },
      { name: 'disappear_interval_sec', type: 'INTEGER', description: 'TTL timer in seconds' },
      { name: 'scheduled_for', type: 'TIMESTAMPTZ', description: 'Deferred delivery date/time' },
      { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Actual dispatch date' }
    ]
  },
  {
    name: 'posts',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Unique social post identifier' },
      { name: 'user_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'Author ID' },
      { name: 'media_urls', type: 'VARCHAR(1000)[]', constraints: 'NOT NULL', description: 'Array of media links for carousels' },
      { name: 'caption_text', type: 'TEXT', description: 'Post caption content' },
      { name: 'location_tag', type: 'VARCHAR(255)', description: 'Geographical reference string' },
      { name: 'hashtags', type: 'VARCHAR(100)[]', description: 'Parsed hashtags for smart indexing' },
      { name: 'likes_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Cached likes tally' },
      { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Publishing date' }
    ]
  },
  {
    name: 'reels',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Unique video identifier' },
      { name: 'user_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'Creator ID' },
      { name: 'video_url', type: 'VARCHAR(1000)', constraints: 'NOT NULL', description: 'CDN pathway to video source' },
      { name: 'thumbnail_url', type: 'VARCHAR(1000)', description: 'Cover image snapshot' },
      { name: 'caption', type: 'TEXT', description: 'Creator caption' },
      { name: 'music_track_name', type: 'VARCHAR(255)', description: 'Associated soundtrack metadata' },
      { name: 'likes_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Likes statistic count' },
      { name: 'shares_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Shares count' },
      { name: 'virtual_gifts_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Received gift tally' },
      { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Creation date' }
    ]
  },
  {
    name: 'monetization_subscriptions',
    fields: [
      { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY', description: 'Subscription contract ID' },
      { name: 'creator_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'Owner of content tier' },
      { name: 'subscriber_id', type: 'UUID', constraints: 'FOREIGN KEY REFERENCES users(id)', description: 'Paying fan ID' },
      { name: 'tier_level', type: 'INTEGER', constraints: 'NOT NULL DEFAULT 1', description: 'Levels representing features' },
      { name: 'monthly_rate_usd', type: 'NUMERIC(10, 2)', constraints: 'NOT NULL', description: 'Rate of billing cycle' },
      { name: 'status', type: 'VARCHAR(20)', constraints: 'NOT NULL (active, canceled, grace)', description: 'Stripe webhook status' },
      { name: 'expires_at', type: 'TIMESTAMPTZ', constraints: 'NOT NULL', description: 'Expiry trigger threshold' }
    ]
  }
];
