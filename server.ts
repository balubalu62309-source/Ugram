import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Initialize standard middleware
app.use(express.json());

// Initialize Gemini API
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    ai = new GoogleGenAI({ apiKey });
  } else {
    console.warn('GEMINI_API_KEY environment variable is not defined or is placeholder. Falling back to local intelligence models.');
  }
} catch (error) {
  console.error('Failed to initialize Google Gen AI:', error);
}

// Memory databases for our mock elements to support full dynamic interaction
let users = [
  {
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
  },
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
    isVerified: false,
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
    isVerified: false,
  }
];

let chats = [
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

let messages = [
  {
    id: 'm1',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Hey Alex! Did you review the UI designs for the short video reel overlay?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm2',
    chatId: 'chat_elena',
    senderId: 'user_me',
    text: 'Yes! They look ultra-clean. I love the side action buttons and the smooth swipe-up animation.',
    timestamp: new Date(Date.now() - 3300000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm3',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Awesome. I sent over the updated asset files. Let me know what you think!',
    timestamp: new Date(Date.now() - 3000000).toISOString(),
    type: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    isRead: false,
  },
  {
    id: 'm4',
    chatId: 'chat_elena',
    senderId: 'user_elena',
    text: 'Here is my voice memo on the feedback from early alpha testers:',
    timestamp: new Date(Date.now() - 2500000).toISOString(),
    type: 'voice',
    audioDuration: 34,
    isRead: false,
  },
  {
    id: 'm5',
    chatId: 'chat_marcus',
    senderId: 'user_marcus',
    text: 'Hey bro, are we hitting the gym today? High intensity chest day scheduled.',
    timestamp: new Date(Date.now() - 10000000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm6',
    chatId: 'chat_marcus',
    senderId: 'user_me',
    text: 'Absolutely, sign me up! I’ll meet you there around 6 PM.',
    timestamp: new Date(Date.now() - 9500000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm7',
    chatId: 'chat_group_hq',
    senderId: 'user_crypto',
    text: 'Just deployed the updated AI content moderation pipeline on the staging environment.',
    timestamp: new Date(Date.now() - 5000000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm8',
    chatId: 'chat_group_hq',
    senderId: 'user_elena',
    text: 'Nice! Does it support real-time voice-to-text safety screening?',
    timestamp: new Date(Date.now() - 4800000).toISOString(),
    type: 'text',
    isRead: true,
  },
  {
    id: 'm9',
    chatId: 'chat_chan_trends',
    senderId: 'user_me',
    text: '📢 WELCOME TO THE CONNECTVERSE REVOLUTION! Today, we officially roll out version 1.2 with decentralized end-to-end encryption toggles, real-time audio streams, and automated AI subtitles. Let us build the ultimate network together!',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    type: 'text',
    isRead: true,
  }
];

let posts = [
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

let reels = [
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

let stories = [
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

let reportTickets = [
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

// --- API ENDPOINTS ---

// GET Social Feed
app.get('/api/posts', (req: Request, res: Response) => {
  res.json(posts);
});

// POST Social Feed
app.post('/api/posts', (req: Request, res: Response) => {
  const { caption, location, media } = req.body;
  const newPost = {
    id: `post_${Date.now()}`,
    userId: 'user_me',
    username: 'alex_verse',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    media: media || ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'],
    caption: caption || 'Created via ConnectVerse Core API',
    location: location || 'Metaverse Headquarters',
    hashtags: caption ? (caption.match(/#\w+/g) || []).map((h: string) => h.substring(1)) : [],
    likes: 0,
    hasLiked: false,
    comments: [],
    timestamp: new Date().toISOString(),
    isSaved: false,
  };
  posts.unshift(newPost);
  res.status(201).json(newPost);
});

// POST Likes
app.post('/api/posts/:id/like', (req: Request, res: Response) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);
  if (post) {
    post.hasLiked = !post.hasLiked;
    post.likes += post.hasLiked ? 1 : -1;
    return res.json(post);
  }
  res.status(404).json({ error: 'Post not found' });
});

// POST Comment
app.post('/api/posts/:id/comments', (req: Request, res: Response) => {
  const { id } = req.params;
  const { text } = req.body;
  const post = posts.find((p) => p.id === id);
  if (post && text) {
    const newComment = {
      id: `c_${Date.now()}`,
      username: 'alex_verse',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      text,
      timestamp: new Date().toISOString(),
    };
    post.comments.push(newComment);
    return res.json(post);
  }
  res.status(404).json({ error: 'Post or text not found' });
});

// GET Chats
app.get('/api/chats', (req: Request, res: Response) => {
  res.json(chats);
});

// GET Messages for Chat
app.get('/api/chats/:chatId/messages', (req: Request, res: Response) => {
  const { chatId } = req.params;
  const chatMessages = messages.filter((m) => m.chatId === chatId);
  res.json(chatMessages);
});

// POST Message
app.post('/api/chats/:chatId/messages', (req: Request, res: Response) => {
  const { chatId } = req.params;
  const { text, type, mediaUrl, audioDuration, isDisappearing, disappearTimer } = req.body;
  
  const newMessage = {
    id: `m_${Date.now()}`,
    chatId,
    senderId: 'user_me',
    text: text || '',
    timestamp: new Date().toISOString(),
    type: type || 'text',
    mediaUrl,
    audioDuration,
    isRead: false,
    isDisappearing: !!isDisappearing,
    disappearTimer,
  };

  messages.push(newMessage);

  // Clear unread counts for me, reset typing indicator
  const chat = chats.find((c) => c.id === chatId);
  if (chat) {
    chat.unreadCount = 0;
  }

  // Trigger dynamic mock reply from other chat member if it is a 1-to-1 chat
  if (chat && chat.type === 'one-to-one' && text) {
    setTimeout(() => {
      const replies = [
        "That's super interesting! Tell me more.",
        "Got it! Let's schedule a brief sync to discuss this.",
        "Perfect. ConnectVerse makes this incredibly smooth.",
        "Let me analyze that context and get right back to you.",
        "Amazing work, Alex!"
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      messages.push({
        id: `m_reply_${Date.now()}`,
        chatId,
        senderId: chat.id.replace('chat_', 'user_'), // map back to sender user
        text: randomReply,
        timestamp: new Date().toISOString(),
        type: 'text',
        isRead: false,
      });
      chat.unreadCount += 1;
    }, 1500);
  }

  res.status(201).json(newMessage);
});

// GET Reels
app.get('/api/reels', (req: Request, res: Response) => {
  res.json(reels);
});

// GET Stories
app.get('/api/stories', (req: Request, res: Response) => {
  res.json(stories);
});

// GET Reports for Admin Dashboard
app.get('/api/reports', (req: Request, res: Response) => {
  res.json(reportTickets);
});

// POST Resolve Report
app.post('/api/reports/:id/resolve', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body; // 'resolved' or 'dismissed'
  const report = reportTickets.find((r) => r.id === id);
  if (report) {
    report.status = status || 'resolved';
    return res.json(report);
  }
  res.status(404).json({ error: 'Report not found' });
});

// --- AI ADVANCED FEATURES (GEMINI PROXY) ---

// 1. AI Caption Generator / Hashtag Suggestion
app.post('/api/ai/generate-caption', async (req: Request, res: Response) => {
  const { promptText } = req.body;
  if (!promptText) {
    return res.status(400).json({ error: 'Keywords or prompt text is required' });
  }

  try {
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are an expert social media AI assistant for ConnectVerse. Write a highly engaging, sophisticated caption with matching trending hashtags based on this input: "${promptText}". Format output as JSON with fields "caption" and "hashtags" (array of strings). Do not return markdown tags, return only raw JSON.`,
      });
      const responseText = response.text || '';
      try {
        const parsed = JSON.parse(responseText.trim().replace(/```json|```/g, ''));
        return res.json(parsed);
      } catch (e) {
        // Safe parsing fallback if Gemini didn't return pure JSON
        const hashtags = responseText.match(/#\w+/g) || ['#ConnectVerse', '#AI', '#Inspiration'];
        const cleanCaption = responseText.replace(/#\w+/g, '').trim();
        return res.json({
          caption: cleanCaption || responseText,
          hashtags: hashtags.map((h: string) => h.replace('#', '')),
        });
      }
    }
  } catch (error) {
    console.error('Gemini caption generation error:', error);
  }

  // Fallback caption generator
  const generatedCaption = `Chasing the perfect vibes in our newly unlocked journey: ${promptText}! ✨ Experience is everything.`;
  res.json({
    caption: generatedCaption,
    hashtags: ['ConnectVerse', 'VibeCheck', 'CreativeAI', 'NextGen', 'Stellar'],
  });
});

// 2. AI Content Moderation & Toxicity Safety Scoring
app.post('/api/ai/moderate-content', async (req: Request, res: Response) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'Content is required for safety check' });
  }

  try {
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are a sophisticated content moderation AI running inside the ConnectVerse Trust & Safety framework. Analyze the safety and quality of this post content: "${content}". Rate the toxicity on a scale of 0 to 100, flag any inappropriate elements, and state if it is APPROVED or REJECTED. Format output as JSON with fields "approved" (boolean), "toxicityScore" (0-100 number), "reason" (string), "categories" (object of sub-scores e.g. spam, hateSpeech, adultContent from 0-100). Return only raw JSON.`,
      });
      const responseText = response.text || '';
      try {
        const parsed = JSON.parse(responseText.trim().replace(/```json|```/g, ''));
        return res.json(parsed);
      } catch (e) {
        console.warn('Could not parse Gemini JSON response, falling back.');
      }
    }
  } catch (error) {
    console.error('Gemini content moderation error:', error);
  }

  // Heuristic safety scoring fallback
  const lowerContent = content.toLowerCase();
  const containsBadWord = lowerContent.includes('spam') || lowerContent.includes('hack') || lowerContent.includes('crypto scam');
  res.json({
    approved: !containsBadWord,
    toxicityScore: containsBadWord ? 85 : 5,
    reason: containsBadWord ? 'Contains flagged promotional keyphrases or potential spam trigger.' : 'Fully compliant with ConnectVerse Community Guidelines.',
    categories: {
      spam: containsBadWord ? 90 : 10,
      hateSpeech: 0,
      adultContent: 0,
    }
  });
});

// 3. AI Smart Recommendation Algorithm
app.post('/api/ai/recommendations', async (req: Request, res: Response) => {
  const { userInterests } = req.body;
  // Recommendations dynamically reorders posts and reels based on user matching profiles
  try {
    if (ai && userInterests) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Given user interests: "${userInterests.join(', ')}", evaluate our available content types: Reels (Phonk Gym Beats, Swiss mountain drone hike, Blockchain upgrades) and Posts (Venice sunset, Workout motivation). Order them by personal relevance to the user and suggest a matching score (0-100). Format output as JSON array of objects with fields "id" (e.g. "reel_1", "post_1"), "relevanceScore" (number), and "recommendationReason" (string).`,
      });
      const responseText = response.text || '';
      try {
        const parsed = JSON.parse(responseText.trim().replace(/```json|```/g, ''));
        return res.json(parsed);
      } catch (e) {
        console.warn('Gemini recommendation parse error, using fallbacks.');
      }
    }
  } catch (error) {
    console.error('Gemini recommendation algorithm failed:', error);
  }

  // Heuristic ranking fallback
  const interestsStr = (userInterests || []).join(' ').toLowerCase();
  const results = [
    { id: 'reel_1', relevanceScore: interestsStr.includes('fitness') || interestsStr.includes('workout') || interestsStr.includes('gym') ? 95 : 60, recommendationReason: 'High performance fitness reel matching active workout profiles.' },
    { id: 'reel_2', relevanceScore: interestsStr.includes('travel') || interestsStr.includes('mountain') || interestsStr.includes('nature') ? 98 : 70, recommendationReason: 'Breathtaking high-altitude Swiss Alps exploration drone shot.' },
    { id: 'reel_3', relevanceScore: interestsStr.includes('crypto') || interestsStr.includes('blockchain') || interestsStr.includes('tech') ? 92 : 55, recommendationReason: 'Comprehensive blockchain upgrade analysis and smart protocol fees.' },
    { id: 'post_1', relevanceScore: interestsStr.includes('travel') || interestsStr.includes('sunset') ? 90 : 65, recommendationReason: 'Cinematic Venice canal sunset captured on a multi-image carousel.' },
    { id: 'post_2', relevanceScore: interestsStr.includes('fitness') || interestsStr.includes('motivation') ? 88 : 50, recommendationReason: 'Marcus Sterling fitness consistency and daily self-discipline roadmap.' }
  ];
  res.json(results.sort((a, b) => b.relevanceScore - a.relevanceScore));
});

// 4. Voice to Text Transcription Proxy
app.post('/api/ai/voice-to-text', (req: Request, res: Response) => {
  const { duration } = req.body;
  const transcriptions = [
    "Hey! I checked the database indexes and optimized the latency for real-time WebSockets. Ready for the load test!",
    "Let’s sync tomorrow morning on the creator monetization portal and virtual gifts. Cheers!",
    "Just wrapped up recording the new travel vlog. The Swiss Alps are absolutely spectacular in the spring!",
    "Remember to enable two-factor authentication on your administrative panel profiles. Security first!"
  ];
  const selected = transcriptions[Math.floor(Math.random() * transcriptions.length)];
  res.json({
    transcription: selected,
    duration: duration || 24,
    confidence: 0.98
  });
});

// Configure Vite or production static file serving
const isProd = process.env.NODE_ENV === 'production';

if (isProd) {
  // Serve static assets from the compiled Vite build
  app.use(express.static(path.join(__dirname, '..', 'dist')));
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
  });
} else {
  // Mount Vite developer server in middleware mode
  const { createServer } = await import('vite');
  const viteServer = await createServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(viteServer.middlewares);
}

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`ConnectVerse full-stack protocol online on port ${PORT}`);
});
