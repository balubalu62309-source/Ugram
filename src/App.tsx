import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Compass,
  Tv,
  Sparkles,
  ShieldAlert,
  Database,
  Send,
  Heart,
  Share2,
  Bookmark,
  Plus,
  Search,
  CheckCircle,
  MoreHorizontal,
  Volume2,
  Lock,
  Eye,
  Settings,
  Flame,
  Music,
  Tv2,
  Trash2,
  Gift,
  PlusCircle,
  AlertTriangle,
  User,
  Users,
  Radio,
  Clock,
  PieChart,
  DollarSign,
  TrendingUp,
  Sliders,
  Check,
  X,
  FileText,
  Video,
  Mic,
  Smile,
  Calendar,
  LockKeyhole,
  Info,
  Layers,
  Zap,
  Server
} from 'lucide-react';
import { 
  User as UserType, 
  Chat as ChatType, 
  Message as MessageType, 
  Post as PostType, 
  Story as StoryType, 
  Reel as ReelType, 
  CreatorStats, 
  ReportTicket, 
  TableSchema 
} from './types';
import Sidebar from './components/Sidebar';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState('social');

  // Authentication simulation states
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authOtp, setAuthOtp] = useState('');
  const [authMethod, setAuthMethod] = useState<'email' | 'phone' | 'oauth'>('email');
  const [mfaCode, setMfaCode] = useState('');
  const [mfaVerified, setMfaVerified] = useState(false);
  const [isTwoFactorModalOpen, setIsTwoFactorModalOpen] = useState(false);

  // Core Data States (synchronized with backend where applicable)
  const [currentUser, setCurrentUser] = useState<UserType>({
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
  });

  const [chats, setChats] = useState<ChatType[]>([]);
  const [selectedChat, setSelectedChat] = useState<ChatType | null>(null);
  const [chatMessages, setChatMessages] = useState<MessageType[]>([]);
  const [typedMessage, setTypedMessage] = useState('');
  const [chatSearch, setChatSearch] = useState('');

  // Chat settings options
  const [disappearingMessages, setDisappearingMessages] = useState(false);
  const [disappearInterval, setDisappearInterval] = useState(60); // 60 seconds
  const [scheduledTime, setScheduledTime] = useState('');
  const [isScheduledActive, setIsScheduledActive] = useState(false);

  // Social Posts
  const [posts, setPosts] = useState<PostType[]>([]);
  const [newCommentText, setNewCommentText] = useState<{ [postId: string]: string }>({});
  const [storyActive, setStoryActive] = useState<StoryType | null>(null);
  const [stories, setStories] = useState<StoryType[]>([]);

  // Reels
  const [reels, setReels] = useState<ReelType[]>([]);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [duetMode, setDuetMode] = useState(false);
  const [duetVideo, setDuetVideo] = useState<string | null>(null);
  const [giftQuantity, setGiftQuantity] = useState(1);
  const [giftModalReel, setGiftModalReel] = useState<ReelType | null>(null);

  // Content Creator Studio
  const [creatorDraftCaption, setCreatorDraftCaption] = useState('');
  const [creatorKeywords, setCreatorKeywords] = useState('');
  const [isAiGeneratingCaption, setIsAiGeneratingCaption] = useState(false);
  const [isAiCheckingSafety, setIsAiCheckingSafety] = useState(false);
  const [aiSafetyReport, setAiSafetyReport] = useState<any>(null);
  const [creatorDraftLocation, setCreatorDraftLocation] = useState('');
  const [creatorDraftMedia, setCreatorDraftMedia] = useState('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80');
  const [creatorDraftHashtags, setCreatorDraftHashtags] = useState<string[]>([]);
  const [draftSavedMessage, setDraftSavedMessage] = useState('');
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);

  // Admin Dashboard
  const [reports, setReports] = useState<ReportTicket[]>([]);
  const [moderationSearch, setModerationSearch] = useState('');
  const [toxicityTestInput, setToxicityTestInput] = useState('');
  const [toxicityTestResult, setToxicityTestResult] = useState<any>(null);
  const [isTestingToxicity, setIsTestingToxicity] = useState(false);

  // Creator Analytics
  const [creatorStats] = useState<CreatorStats>({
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
  });

  // Call status simulation
  const [activeCall, setActiveCall] = useState<{ type: 'voice' | 'video'; user: string; status: 'ringing' | 'connected' } | null>(null);

  // User list for starting a new chat or search
  const [availableUsers] = useState<UserType[]>([
    { id: 'user_elena', username: 'elena_travels', displayName: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', followersCount: 89300, followingCount: 450, privacy: 'public', isVerified: true },
    { id: 'user_marcus', username: 'marcus_fit', displayName: 'Marcus Sterling', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', followersCount: 45000, followingCount: 210, privacy: 'public', isVerified: false },
    { id: 'user_crypto', username: 'crypto_champ', displayName: 'Crypto Champ', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', followersCount: 154000, followingCount: 18, privacy: 'public', isVerified: true },
    { id: 'user_sophia', username: 'sophia_chef', displayName: 'Chef Sophia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80', followersCount: 23100, followingCount: 890, privacy: 'public', isVerified: false }
  ]);

  // DB Schema & Technical blueprint metadata
  const [dbSchemas] = useState<TableSchema[]>([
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
        { name: 'is_read', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Read receipt state marker' },
        { name: 'is_disappearing', type: 'BOOLEAN', constraints: 'DEFAULT false', description: 'Self destruct indicator' },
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
        { name: 'caption', type: 'TEXT', description: 'Creator caption' },
        { name: 'likes_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Likes statistic count' },
        { name: 'shares_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Shares count' },
        { name: 'virtual_gifts_count', type: 'INTEGER', constraints: 'DEFAULT 0', description: 'Received gift tally' },
        { name: 'created_at', type: 'TIMESTAMPTZ', constraints: 'DEFAULT NOW()', description: 'Creation date' }
      ]
    }
  ]);

  // Load application data on startup
  useEffect(() => {
    fetchPosts();
    fetchChats();
    fetchReels();
    fetchStories();
    fetchReports();
  }, []);

  // Fetch from backend
  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (e) {
      console.error('Error fetching posts:', e);
    }
  };

  const fetchChats = async () => {
    try {
      const res = await fetch('/api/chats');
      if (res.ok) {
        const data = await res.json();
        setChats(data);
        if (data.length > 0) {
          selectChatAndMessages(data[0]);
        }
      }
    } catch (e) {
      console.error('Error fetching chats:', e);
    }
  };

  const selectChatAndMessages = async (chat: ChatType) => {
    setSelectedChat(chat);
    try {
      const res = await fetch(`/api/chats/${chat.id}/messages`);
      if (res.ok) {
        const data = await res.json();
        setChatMessages(data);
      }
    } catch (e) {
      console.error('Error fetching chat messages:', e);
    }
  };

  const fetchReels = async () => {
    try {
      const res = await fetch('/api/reels');
      if (res.ok) {
        const data = await res.json();
        setReels(data);
      }
    } catch (e) {
      console.error('Error fetching reels:', e);
    }
  };

  const fetchStories = async () => {
    try {
      const res = await fetch('/api/stories');
      if (res.ok) {
        const data = await res.json();
        setStories(data);
      }
    } catch (e) {
      console.error('Error fetching stories:', e);
    }
  };

  const fetchReports = async () => {
    try {
      const res = await fetch('/api/reports');
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (e) {
      console.error('Error fetching reports:', e);
    }
  };

  // Handle post liking
  const handleLikePost = async (postId: string) => {
    try {
      const res = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
      if (res.ok) {
        const updated = await res.json();
        setPosts(posts.map(p => p.id === postId ? updated : p));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Handle posting a comment
  const handleAddComment = async (postId: string) => {
    const text = newCommentText[postId];
    if (!text) return;
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        const updated = await res.json();
        setPosts(posts.map(p => p.id === postId ? updated : p));
        setNewCommentText({ ...newCommentText, [postId]: '' });
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Handle dispatching a message
  const handleSendMessage = async (e?: React.FormEvent, customType?: 'image' | 'voice') => {
    if (e) e.preventDefault();
    if (!selectedChat) return;

    let payload: any = {
      text: typedMessage,
      type: 'text'
    };

    if (customType === 'image') {
      payload = {
        text: '📸 Look at this layout upgrade draft!',
        type: 'image',
        mediaUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80'
      };
    } else if (customType === 'voice') {
      // Simulate real-time automated Gemini audio-to-text safety transcription
      try {
        const transRes = await fetch('/api/ai/voice-to-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ duration: 18 })
        });
        const transData = await transRes.json();
        payload = {
          text: `🎙️ Voice Memo: "${transData.transcription}"`,
          type: 'voice',
          audioDuration: 18,
        };
      } catch (err) {
        payload = {
          text: '🎙️ Voice message transcription offline',
          type: 'voice',
          audioDuration: 12
        };
      }
    } else if (!typedMessage.trim()) {
      return;
    }

    if (disappearingMessages) {
      payload.isDisappearing = true;
      payload.disappearTimer = disappearInterval;
    }

    if (isScheduledActive && scheduledTime) {
      payload.scheduledTime = scheduledTime;
    }

    try {
      const res = await fetch(`/api/chats/${selectedChat.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const msg = await res.json();
        
        // Add locally
        if (!payload.scheduledTime) {
          setChatMessages(prev => [...prev, msg]);
        } else {
          alert(`Message scheduled for ${new Date(scheduledTime).toLocaleString()}`);
        }

        setTypedMessage('');
        setIsScheduledActive(false);

        // Auto reload chat messages after 1.8 seconds to capture mocked agent replies
        setTimeout(() => {
          selectChatAndMessages(selectedChat);
        }, 1800);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // AI Creator Studio Options
  const handleGenerateAiCaption = async () => {
    if (!creatorKeywords.trim()) return;
    setIsAiGeneratingCaption(true);
    try {
      const res = await fetch('/api/ai/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ promptText: creatorKeywords })
      });
      if (res.ok) {
        const data = await res.json();
        setCreatorDraftCaption(data.caption);
        setCreatorDraftHashtags(data.hashtags || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiGeneratingCaption(false);
    }
  };

  const handleAiSafetyCheck = async () => {
    if (!creatorDraftCaption.trim()) return;
    setIsAiCheckingSafety(true);
    try {
      const res = await fetch('/api/ai/moderate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: creatorDraftCaption })
      });
      if (res.ok) {
        const data = await res.json();
        setAiSafetyReport(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiCheckingSafety(false);
    }
  };

  const handleSaveDraft = () => {
    setDraftSavedMessage('Draft successfully stored to local Redis cache cluster. Status: STANDBY_PUBLISH.');
    setTimeout(() => setDraftSavedMessage(''), 4000);
  };

  const handlePublishDraft = async () => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caption: creatorDraftCaption,
          location: creatorDraftLocation,
          media: [creatorDraftMedia]
        })
      });
      if (res.ok) {
        await fetchPosts();
        setActiveTab('social');
        // Reset Draft Form
        setCreatorDraftCaption('');
        setCreatorKeywords('');
        setCreatorDraftLocation('');
        setAiSafetyReport(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Live Admin Toxicity Tester Tool
  const handleTestToxicity = async () => {
    if (!toxicityTestInput.trim()) return;
    setIsTestingToxicity(true);
    try {
      const res = await fetch('/api/ai/moderate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: toxicityTestInput })
      });
      if (res.ok) {
        const data = await res.json();
        setToxicityTestResult(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsTestingToxicity(false);
    }
  };

  // Resolve moderation ticket
  const handleResolveTicket = async (id: string, status: 'resolved' | 'dismissed') => {
    try {
      const res = await fetch(`/api/reports/${id}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchReports();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Simulated Voice/Video Call Management
  const triggerCall = (type: 'voice' | 'video', userName: string) => {
    setActiveCall({ type, user: userName, status: 'ringing' });
    setTimeout(() => {
      setActiveCall(prev => prev ? { ...prev, status: 'connected' } : null);
    }, 2500);
  };

  // Simulated Digital Gift Dispatch on Reels
  const sendGiftToCreator = (reel: ReelType) => {
    setReels(reels.map(r => r.id === reel.id ? { ...r, giftsCount: r.giftsCount + Number(giftQuantity) } : r));
    alert(`Successfully sent ${giftQuantity} virtual golden crown gift(s) to @${reel.username}! Creator revenue shares credited.`);
    setGiftModalReel(null);
  };

  // Handle dynamic auth
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return (
    <div className="flex bg-[#050505] text-white min-h-screen font-sans selection:bg-[#7D66FF] selection:text-white overflow-x-hidden">
      
      {/* 2FA Verification and Setup Modal */}
      {isTwoFactorModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#0c0d12] border border-[#1e2330] rounded-3xl p-8 max-w-md w-full">
            <div className="flex items-center space-x-3 text-[#7D66FF] mb-4">
              <LockKeyhole className="w-8 h-8" />
              <h3 className="text-xl font-bold">Two-Factor Authenticator Setup</h3>
            </div>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Scan the generated TOTP secure QR code in Google Authenticator or entry code below. Enter code to register system verification state.
            </p>
            <div className="bg-white p-4 rounded-2xl flex justify-center mb-4">
              {/* Dummy QR representation */}
              <div className="w-40 h-40 bg-slate-100 flex flex-col items-center justify-center text-black border-4 border-slate-300">
                <div className="flex gap-1 mb-1">{[1,2,3,4].map(n => <div key={n} className="w-6 h-6 bg-black"></div>)}</div>
                <div className="flex gap-1 mb-1">{[1,2,3,4].map(n => <div key={n} className="w-6 h-6 bg-black"></div>)}</div>
                <p className="text-[10px] font-mono font-bold mt-1 text-purple-700">CONNECTVERSE_2FA</p>
              </div>
            </div>
            <div className="text-xs font-mono text-[#7D66FF] text-center mb-4 bg-purple-950/30 p-2 rounded-lg border border-purple-500/20">
              SECRET: K7YV G6TX N3W9 2L7X
            </div>
            <input
              type="text"
              placeholder="Enter 6-digit dynamic token"
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value)}
              className="w-full bg-[#161822] border border-[#1e2330] rounded-xl px-4 py-3 text-sm text-center tracking-widest outline-none focus:border-[#7D66FF] mb-4 text-white"
            />
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setMfaVerified(true);
                  setIsTwoFactorModalOpen(false);
                  setCurrentUser({ ...currentUser, twoFactorEnabled: true });
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-2.5 rounded-xl text-sm"
              >
                Verify & Enable
              </button>
              <button
                onClick={() => setIsTwoFactorModalOpen(false)}
                className="bg-[#161822] border border-[#1e2330] px-4 rounded-xl text-xs text-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Call UI */}
      {activeCall && (
        <div className="fixed top-6 right-6 z-50 bg-[#0c0d12]/95 border border-[#1e2330] rounded-3xl p-6 shadow-2xl w-80 text-center animate-fade-in backdrop-blur-lg">
          <div className="relative mx-auto w-20 h-20 rounded-full mb-4 overflow-hidden border-2 border-[#7D66FF]">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" 
              className="object-cover w-full h-full" 
              alt="Elena" 
            />
            {activeCall.type === 'video' && (
              <span className="absolute inset-0 bg-indigo-500/10 flex items-center justify-center">
                <Video className="w-8 h-8 text-white animate-pulse" />
              </span>
            )}
          </div>
          <h4 className="font-bold text-lg text-white">{activeCall.user}</h4>
          <p className="text-xs text-purple-400 mb-6 font-mono capitalize tracking-widest">
            {activeCall.status === 'ringing' ? '📞 Connecting Security Protocol...' : '⚡ SECURE CALL ACTIVE'}
          </p>

          {activeCall.status === 'connected' && activeCall.type === 'video' && (
            <div className="bg-[#050505] p-3 rounded-2xl mb-4 border border-[#1e2330]">
              <div className="aspect-video bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-2 right-2 w-14 h-10 bg-black rounded border border-white/10 overflow-hidden">
                  <img src={currentUser.avatar} alt="Me" className="object-cover w-full h-full" />
                </div>
                <p className="text-[10px] text-gray-500 font-mono">1080p WebRTC E2EE Feed</p>
              </div>
            </div>
          )}

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setActiveCall(null)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-full text-xs transition-colors flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
              <span>End Stream</span>
            </button>
          </div>
        </div>
      )}

      {/* Story View Modal Overlay */}
      {storyActive && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="relative max-w-lg w-full h-[85vh] bg-slate-950 rounded-3xl overflow-hidden border border-[#1F1F1F] flex flex-col">
            <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20 bg-gradient-to-b from-black/80 to-transparent p-4 rounded-t-2xl">
              <div className="flex items-center space-x-3">
                <img src={storyActive.userAvatar} alt="Story Avatar" className="w-10 h-10 rounded-full border-2 border-[#7D66FF]" />
                <div>
                  <h4 className="font-bold text-sm text-white">{storyActive.username}</h4>
                  <p className="text-[9px] text-gray-400 font-mono">Expires in: 24h</p>
                </div>
              </div>
              <button 
                onClick={() => setStoryActive(null)} 
                className="p-2 bg-black/40 hover:bg-black/80 text-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 relative flex items-center justify-center bg-black">
              <img src={storyActive.media} alt="Story Media" className="object-contain max-h-full max-w-full" />
            </div>

            {/* Stories Interactive Replies Box */}
            <div className="p-6 bg-[#080808] border-t border-[#1F1F1F] z-10">
              <div className="space-y-3 mb-4 max-h-24 overflow-y-auto">
                {storyActive.replies.map((rep, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs">
                    <span className="font-bold text-[#7D66FF]">@{rep.username}:</span>
                    <span className="text-gray-300">{rep.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder={`Reply to ${storyActive.username}...`}
                  className="flex-1 bg-[#161616] border border-[#222] rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#7D66FF]/50 text-white"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.currentTarget.value) {
                      const updated = { ...storyActive };
                      updated.replies.push({ username: currentUser.username, text: e.currentTarget.value });
                      setStoryActive(updated);
                      setStories(stories.map(s => s.id === storyActive.id ? updated : s));
                      e.currentTarget.value = '';
                    }
                  }}
                />
                <button 
                  className="bg-[#7D66FF] hover:bg-[#7D66FF]/80 text-white font-bold text-xs px-4 rounded-xl"
                  onClick={() => {
                    alert('Quick emoji reaction delivered to creator!');
                  }}
                >
                  🔥 React
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid Structure */}
      <div className="flex flex-1 max-w-[1600px] mx-auto w-full">
        
        {/* Left Interactive Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          currentUser={currentUser} 
          unresolvedReportsCount={reports.filter(r => r.status === 'pending').length}
        />

        {/* Dynamic Center Stage */}
        <main className="flex-1 flex flex-col border-r border-[#1e2330] overflow-y-auto min-h-screen">
          
          {/* Header */}
          <header className="h-[80px] border-b border-[#1e2330] flex items-center px-10 justify-between sticky top-0 bg-[#050505]/95 backdrop-blur-md z-40">
            <div className="flex flex-col">
              <h1 className="font-serif text-2xl italic font-semibold tracking-wide text-white">
                {activeTab === 'social' && 'Social Discover'}
                {activeTab === 'chats' && 'Unified Inbox'}
                {activeTab === 'reels' && 'Connect Reels'}
                {activeTab === 'ai' && 'Creator Studio AI'}
                {activeTab === 'admin' && 'Trust & Safety Moderator'}
                {activeTab === 'architecture' && 'ConnectVerse Architecture Platform'}
              </h1>
              <p className="text-[10px] text-gray-500 font-mono tracking-wider">
                {activeTab === 'social' && 'REAL-TIME ACTIVITY FEED'}
                {activeTab === 'chats' && 'END-TO-END ENCRYPTED PIPELINE'}
                {activeTab === 'reels' && 'AI RECOMMENDED SHORT VIDEOS'}
                {activeTab === 'ai' && 'INTELLIGENT CONTENT CO-PILOT'}
                {activeTab === 'admin' && 'HEURISTIC CONTENT SUPERVISION'}
                {activeTab === 'architecture' && 'SYSTEM COMPILATION SPECIFICATION'}
              </p>
            </div>

            {/* Quick search and stats */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 px-3.5 py-1.5 rounded-full">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-xs font-bold text-orange-300">Creator Hub Live</span>
              </div>
            </div>
          </header>

          {/* Subview router */}
          <div className="flex-1 p-8">

            {/* Tab 1: SOCIAL FEED (Instagram style) */}
            {activeTab === 'social' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Posts Feed Column */}
                <div className="lg:col-span-2 space-y-8">
                  {posts.map((post) => (
                    <article key={post.id} className="bg-[#080808] border border-[#1e2330] rounded-3xl overflow-hidden transition-all duration-300 hover:border-[#7D66FF]/20 shadow-xl shadow-black/45">
                      {/* Publisher Banner */}
                      <div className="p-5 flex items-center justify-between border-b border-white/[0.03]">
                        <div className="flex items-center space-x-3">
                          <img src={post.userAvatar} alt={post.username} className="w-11 h-11 rounded-full border-2 border-purple-500/30 object-cover" />
                          <div>
                            <h4 className="text-sm font-bold text-white flex items-center">
                              {post.username}
                              <CheckCircle className="w-3.5 h-3.5 text-blue-400 ml-1.5" />
                            </h4>
                            <p className="text-[10px] text-gray-400 flex items-center font-mono">
                              <Clock className="w-3 h-3 mr-1" />
                              {post.location || 'Distributed Network'}
                            </p>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Multi-Image Carousel Simulation */}
                      <div className="relative aspect-video bg-black/40 flex overflow-x-auto snap-x snap-mandatory scrollbar-thin">
                        {post.media.map((imgUrl, i) => (
                          <div key={i} className="min-w-full h-full snap-start relative">
                            <img src={imgUrl} alt={`carousel-${i}`} className="w-full h-full object-cover" />
                            <span className="absolute bottom-4 right-4 bg-black/60 text-[10px] px-2 py-1 rounded font-mono text-white">
                              {i + 1}/{post.media.length}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons bar */}
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <button 
                              onClick={() => handleLikePost(post.id)}
                              className={`flex items-center space-x-1.5 group ${post.hasLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                            >
                              <Heart className={`w-6 h-6 transition-transform duration-200 group-hover:scale-125 ${post.hasLiked ? 'fill-current' : ''}`} />
                              <span className="text-xs font-bold font-mono">{post.likes}</span>
                            </button>
                            <button className="flex items-center space-x-1.5 text-gray-400 hover:text-purple-400">
                              <MessageSquare className="w-6 h-6" />
                              <span className="text-xs font-bold font-mono">{post.comments.length}</span>
                            </button>
                            <button 
                              onClick={() => alert('Secure Link copied! Embed to other platforms active.')}
                              className="text-gray-400 hover:text-blue-400"
                            >
                              <Share2 className="w-5 h-5" />
                            </button>
                          </div>
                          <button 
                            onClick={() => {
                              alert('Post pinned to your secure personal bookmark vaults.');
                            }}
                            className="text-gray-400 hover:text-[#7D66FF]"
                          >
                            <Bookmark className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Caption section */}
                        <div className="space-y-2 mb-4">
                          <p className="text-xs text-gray-200 leading-relaxed">
                            <span className="font-bold text-[#7D66FF] mr-2">@{post.username}</span>
                            {post.caption}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {post.hashtags.map((tag, i) => (
                              <span key={i} className="text-[10px] text-[#7D66FF] bg-[#7D66FF]/10 px-2 py-0.5 rounded font-mono">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Comments loop */}
                        <div className="border-t border-white/[0.03] pt-4 space-y-3 max-h-36 overflow-y-auto">
                          {post.comments.map((comment) => (
                            <div key={comment.id} className="text-xs flex items-start space-x-2 bg-white/[0.01] p-2 rounded-xl">
                              <span className="font-bold text-gray-300">@{comment.username}</span>
                              <p className="text-gray-400 flex-1">{comment.text}</p>
                            </div>
                          ))}
                        </div>

                        {/* Add comment box */}
                        <div className="flex space-x-2 mt-4 border-t border-white/[0.03] pt-3">
                          <input
                            type="text"
                            placeholder="Add a comment to this thread..."
                            value={newCommentText[post.id] || ''}
                            onChange={(e) => setNewCommentText({ ...newCommentText, [post.id]: e.target.value })}
                            className="flex-1 bg-[#121212] border border-[#222] rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-[#7D66FF]/50"
                          />
                          <button
                            onClick={() => handleAddComment(post.id)}
                            className="bg-[#7D66FF] hover:bg-[#7D66FF]/80 text-white font-bold text-xs px-4 rounded-xl transition-colors"
                          >
                            Post
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Right widgets column (Stories, Highlights & Users directory) */}
                <div className="space-y-8">
                  
                  {/* Highlights and Active Stories Panel */}
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">
                      Active Live Stories
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {stories.map((story) => (
                        <button
                          key={story.id}
                          onClick={() => setStoryActive(story)}
                          className="flex flex-col items-center group cursor-pointer outline-none focus:ring-2 focus:ring-[#7D66FF]/50 rounded-xl p-1"
                        >
                          <div className="relative w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr from-[#7D66FF] via-[#FF66CC] to-indigo-500 shadow-md shadow-[#7D66FF]/20 group-hover:scale-105 transition-transform duration-200">
                            <div className="w-full h-full rounded-full bg-[#050505] p-[2px]">
                              <img src={story.userAvatar} alt="user" className="w-full h-full rounded-full object-cover" />
                            </div>
                            <span className="absolute -bottom-1 -right-1 bg-[#7D66FF] text-[9px] px-1 py-0.5 rounded-full font-bold text-white">LIVE</span>
                          </div>
                          <span className="text-[10px] text-gray-400 mt-2 truncate max-w-full">
                            @{story.username}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ConnectVerse Network directory */}
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">
                      Explore Network Creators
                    </h3>
                    <div className="space-y-4">
                      {availableUsers.map((user) => (
                        <div key={user.id} className="flex items-center justify-between p-2 hover:bg-white/[0.02] rounded-2xl transition-all">
                          <div className="flex items-center space-x-3">
                            <img src={user.avatar} alt={user.displayName} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                            <div>
                              <p className="text-xs font-bold text-white flex items-center">
                                {user.displayName}
                                {user.isVerified && <CheckCircle className="w-3 h-3 text-blue-400 ml-1" />}
                              </p>
                              <p className="text-[9px] text-gray-400 font-mono">@{user.username}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => alert(`Subscribed to the private encryption channel of @${user.username}!`)}
                            className="bg-white/10 hover:bg-[#7D66FF] text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-colors"
                          >
                            Follow
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Tab 2: UNIFIED CHAT (Telegram/WhatsApp style) */}
            {activeTab === 'chats' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
                
                {/* Conversations Navigation List */}
                <div className="bg-[#080808] border border-[#1e2330] rounded-3xl flex flex-col overflow-hidden">
                  <div className="p-5 border-b border-white/[0.03]">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search chats, groups..."
                        value={chatSearch}
                        onChange={(e) => setChatSearch(e.target.value)}
                        className="w-full bg-[#121212] border border-[#222] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-[#7D66FF]/50"
                      />
                      <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-1">
                    {chats.filter(c => c.name.toLowerCase().includes(chatSearch.toLowerCase())).map((chat) => (
                      <button
                        key={chat.id}
                        onClick={() => selectChatAndMessages(chat)}
                        className={`w-full text-left p-3.5 rounded-2xl flex items-center justify-between transition-all duration-200 ${
                          selectedChat?.id === chat.id
                            ? 'bg-[#7D66FF]/10 border border-[#7D66FF]/30'
                            : 'hover:bg-white/[0.02] border border-transparent'
                        }`}
                      >
                        <div className="flex items-center space-x-3.5">
                          <div className="relative">
                            <img src={chat.avatar} alt={chat.name} className="w-11 h-11 rounded-2xl object-cover border border-white/5" />
                            {chat.isOnline && (
                              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#080808]"></span>
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white flex items-center">
                              {chat.name}
                              {chat.isEncrypted && <Lock className="w-3 h-3 text-[#7D66FF] ml-1.5" />}
                            </p>
                            <p className="text-[10px] text-gray-400 font-mono flex items-center mt-0.5">
                              {chat.type === 'channel' ? 'Broadcast' : chat.type === 'group' ? 'Group Space' : 'Encrypted DM'}
                            </p>
                          </div>
                        </div>
                        {chat.unreadCount > 0 && (
                          <span className="bg-[#7D66FF] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            {chat.unreadCount}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Settings toggles */}
                  <div className="p-4 bg-white/[0.01] border-t border-white/[0.03] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Disappearing Message (TTL)</span>
                      <input 
                        type="checkbox" 
                        checked={disappearingMessages} 
                        onChange={(e) => setDisappearingMessages(e.target.checked)} 
                        className="rounded border-[#222] bg-[#121212] text-[#7D66FF] focus:ring-[#7D66FF]/50"
                      />
                    </div>
                    {disappearingMessages && (
                      <select 
                        value={disappearInterval} 
                        onChange={(e) => setDisappearInterval(Number(e.target.value))}
                        className="w-full bg-[#121212] border border-[#222] rounded-lg text-[10px] text-gray-400 p-1 outline-none"
                      >
                        <option value="15">15 Seconds</option>
                        <option value="60">1 Minute</option>
                        <option value="3600">1 Hour</option>
                        <option value="86400">24 Hours</option>
                      </select>
                    )}
                  </div>
                </div>

                {/* Open Chat Box Section */}
                <div className="lg:col-span-2 bg-[#080808] border border-[#1e2330] rounded-3xl flex flex-col overflow-hidden">
                  {selectedChat ? (
                    <>
                      {/* Top status bar */}
                      <div className="p-4 bg-white/[0.01] border-b border-white/[0.03] flex items-center justify-between">
                        <div className="flex items-center space-x-3.5">
                          <img src={selectedChat.avatar} alt="Active avatar" className="w-10 h-10 rounded-xl object-cover border border-white/5" />
                          <div>
                            <h4 className="text-xs font-bold text-white flex items-center">
                              {selectedChat.name}
                              <span className="ml-2 text-[9px] bg-[#7D66FF]/20 text-[#7D66FF] px-1.5 py-0.5 rounded border border-[#7D66FF]/20 font-mono">
                                {selectedChat.isEncrypted ? 'E2EE Signal V3' : 'Standard WebRTC'}
                              </span>
                            </h4>
                            <p className="text-[10px] text-gray-400 font-mono">
                              {selectedChat.typingUser ? `💬 ${selectedChat.typingUser} is typing...` : 'Active tunnel secured'}
                            </p>
                          </div>
                        </div>

                        {/* Calling Controls */}
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => triggerCall('voice', selectedChat.name)}
                            className="p-2 bg-white/[0.02] hover:bg-[#7D66FF]/10 text-[#7D66FF] border border-white/[0.05] hover:border-[#7D66FF]/20 rounded-xl transition-all"
                            title="Start voice stream"
                          >
                            <Mic className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => triggerCall('video', selectedChat.name)}
                            className="p-2 bg-white/[0.02] hover:bg-[#7D66FF]/10 text-[#7D66FF] border border-white/[0.05] hover:border-[#7D66FF]/20 rounded-xl transition-all"
                            title="Start video conference"
                          >
                            <Video className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Messages visual board */}
                      <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        {chatMessages.map((msg) => {
                          const isMe = msg.senderId === 'user_me';
                          return (
                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-md p-4 rounded-2xl relative ${
                                isMe 
                                  ? 'bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-[#7D66FF]/30 text-white rounded-tr-none' 
                                  : 'bg-[#121212] border border-white/[0.03] text-gray-200 rounded-tl-none'
                              }`}>
                                
                                {msg.type === 'text' && (
                                  <p className="text-xs leading-relaxed">{msg.text}</p>
                                )}

                                {msg.type === 'image' && (
                                  <div className="space-y-2">
                                    <img src={msg.mediaUrl} alt="Message attachment" className="rounded-lg w-full max-h-48 object-cover" />
                                    <p className="text-xs italic text-gray-300">{msg.text}</p>
                                  </div>
                                )}

                                {msg.type === 'voice' && (
                                  <div className="flex items-center space-x-3 bg-black/40 p-2.5 rounded-xl border border-white/5">
                                    <button 
                                      onClick={() => alert('Playing transcribed digital stream memo')}
                                      className="p-2 bg-[#7D66FF] rounded-full text-white"
                                    >
                                      <Volume2 className="w-4 h-4" />
                                    </button>
                                    <div>
                                      <span className="text-[10px] font-mono text-gray-400 block">Voice Message ({msg.audioDuration}s)</span>
                                      <span className="text-xs font-serif italic text-purple-400">AI Transcribed: "{msg.text.replace('🎙️ Voice Memo: "', '').replace('"', '')}"</span>
                                    </div>
                                  </div>
                                )}

                                <div className="flex items-center justify-between mt-2.5">
                                  <span className="text-[9px] text-gray-500 font-mono">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                  <div className="flex items-center space-x-1.5">
                                    {msg.isDisappearing && (
                                      <span className="text-[9px] text-red-400 font-mono bg-red-950/20 px-1 py-0.5 rounded">
                                        TTL: {msg.disappearTimer}s
                                      </span>
                                    )}
                                    <span className="text-[9px] text-purple-400 font-mono">
                                      {isMe ? '✓✓ Sent' : '✓ Read'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Scheduled Delivery Indicator */}
                      {isScheduledActive && (
                        <div className="bg-[#7D66FF]/10 p-3 px-6 border-t border-[#7D66FF]/20 flex items-center justify-between text-xs text-[#7D66FF]">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>Scheduled delivery state: <strong>{scheduledTime || 'Not Selected'}</strong></span>
                          </div>
                          <button onClick={() => setIsScheduledActive(false)} className="text-gray-400 hover:text-white">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {/* Message draft entry layout */}
                      <form onSubmit={handleSendMessage} className="p-4 bg-white/[0.01] border-t border-white/[0.03] flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => handleSendMessage(undefined, 'image')}
                          className="p-2.5 bg-[#121212] hover:bg-[#7D66FF]/20 text-[#7D66FF] border border-[#222] rounded-xl transition-colors"
                          title="Attach mock photo carousel snippet"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendMessage(undefined, 'voice')}
                          className="p-2.5 bg-[#121212] hover:bg-[#7D66FF]/20 text-[#7D66FF] border border-[#222] rounded-xl transition-colors"
                          title="Record dynamic voice memo"
                        >
                          <Mic className="w-4 h-4" />
                        </button>

                        <input
                          type="text"
                          placeholder="Type an end-to-end encrypted message..."
                          value={typedMessage}
                          onChange={(e) => setTypedMessage(e.target.value)}
                          className="flex-1 bg-[#121212] border border-[#222] rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-[#7D66FF]/50"
                        />

                        {/* Scheduling dropdown helper */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setIsScheduledActive(!isScheduledActive);
                              if (!scheduledTime) {
                                setScheduledTime(new Date(Date.now() + 600000).toISOString().slice(0, 16)); // default to 10 min from now
                              }
                            }}
                            className={`p-2.5 rounded-xl border transition-colors ${
                              isScheduledActive 
                                ? 'bg-[#7D66FF] text-white border-[#7D66FF]' 
                                : 'bg-[#121212] hover:bg-[#7D66FF]/10 text-gray-400 border-[#222]'
                            }`}
                            title="Schedule publication delivery"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                          {isScheduledActive && (
                            <input
                              type="datetime-local"
                              value={scheduledTime}
                              onChange={(e) => setScheduledTime(e.target.value)}
                              className="absolute bottom-12 right-0 bg-[#0c0d12] border border-[#1e2330] p-2 rounded-xl text-[10px] text-white"
                            />
                          )}
                        </div>

                        <button
                          type="submit"
                          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs p-3.5 rounded-xl hover:opacity-90 transition-opacity"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                      <MessageSquare className="w-16 h-16 text-[#7D66FF] opacity-35 mb-4 animate-pulse" />
                      <h4 className="font-bold text-gray-300">No Encrypted Tunnel Established</h4>
                      <p className="text-xs text-gray-500 max-w-sm mt-2">
                        Select an available chat thread from the left list to establish a secure communication route.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Tab 3: REELS (TikTok style) */}
            {activeTab === 'reels' && (
              <div className="flex justify-center items-center py-4">
                <div className="relative w-full max-w-md aspect-[9/16] bg-[#0c0d12] rounded-[36px] overflow-hidden border border-[#1e2330] shadow-2xl shadow-purple-500/5">
                  
                  {/* Current active reel details */}
                  {reels.length > 0 && (
                    <>
                      {/* Fake Video Box Cover */}
                      <div className="absolute inset-0 bg-slate-900 flex flex-col justify-between overflow-hidden">
                        <img 
                          src={reels[activeReelIndex].thumbnailUrl} 
                          alt="thumbnail" 
                          className="w-full h-full object-cover opacity-60 blur-xs absolute inset-0"
                        />
                        {/* Dynamic Duet split simulation */}
                        {duetMode && (
                          <div className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#7D66FF] bg-black/80 flex items-center justify-center z-10">
                            <div className="text-center p-4">
                              <video src={reels[activeReelIndex].videoUrl} className="w-full rounded-xl object-cover aspect-[9/16]" autoPlay loop muted />
                              <span className="text-[10px] bg-[#7D66FF] px-2 py-0.5 rounded font-mono mt-2 block">Duet Camera Feed</span>
                            </div>
                          </div>
                        )}

                        <div className="relative flex-1 flex flex-col justify-between z-10 p-6">
                          {/* Header area */}
                          <div className="flex justify-between items-center text-white/80 bg-black/40 backdrop-blur-md p-3.5 rounded-2xl">
                            <span className="text-xs font-bold font-mono text-[#7D66FF]">✨ RECOMMENDATION MATCH: 98%</span>
                            <div className="flex space-x-2">
                              <button 
                                onClick={() => {
                                  setDuetMode(!duetMode);
                                  alert('Stitching and Duet layouts loaded! Ready for media buffer capture.');
                                }}
                                className={`text-[10px] font-bold px-2.5 py-1 rounded-xl border transition-colors ${duetMode ? 'bg-[#7D66FF] border-[#7D66FF]' : 'bg-black/50 border-white/20 hover:border-[#7D66FF]'}`}
                              >
                                {duetMode ? 'Disable Duet' : '🎬 Duet Mode'}
                              </button>
                            </div>
                          </div>

                          {/* Center playback indicator mock */}
                          <div className="flex items-center justify-center h-48 opacity-45">
                            <Radio className="w-14 h-14 text-white animate-ping" />
                          </div>

                          {/* Footer descriptions */}
                          <div className="bg-gradient-to-t from-black via-black/80 to-transparent p-4 rounded-b-2xl mt-auto">
                            <div className="flex items-center space-x-3 mb-3">
                              <img src={reels[activeReelIndex].userAvatar} alt="creator" className="w-10 h-10 rounded-full border-2 border-[#7D66FF]" />
                              <div>
                                <h4 className="font-bold text-xs flex items-center">
                                  @{reels[activeReelIndex].username}
                                  <span className="ml-1.5 text-blue-400 text-[10px]">✔️</span>
                                </h4>
                                <p className="text-[9px] text-gray-300 font-mono flex items-center">
                                  <Music className="w-3 h-3 mr-1 text-[#7D66FF]" />
                                  {reels[activeReelIndex].musicTitle}
                                </p>
                              </div>
                            </div>
                            <p className="text-xs text-gray-100 leading-relaxed">
                              {reels[activeReelIndex].caption}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Action buttons floating bar */}
                      <div className="absolute right-4 bottom-28 flex flex-col items-center space-y-6 z-20">
                        
                        {/* Likes */}
                        <div className="flex flex-col items-center">
                          <button 
                            onClick={() => {
                              const updated = [...reels];
                              updated[activeReelIndex].hasLiked = !updated[activeReelIndex].hasLiked;
                              updated[activeReelIndex].likes += updated[activeReelIndex].hasLiked ? 1 : -1;
                              setReels(updated);
                            }}
                            className={`p-3.5 rounded-full border backdrop-blur-md transition-all duration-200 ${
                              reels[activeReelIndex].hasLiked
                                ? 'bg-red-500 border-red-500 text-white'
                                : 'bg-black/50 border-white/10 hover:border-[#7D66FF] text-white'
                            }`}
                          >
                            <Heart className={`w-5 h-5 ${reels[activeReelIndex].hasLiked ? 'fill-current' : ''}`} />
                          </button>
                          <span className="text-[10px] text-white font-bold font-mono mt-1">
                            {(reels[activeReelIndex].likes / 1000).toFixed(1)}K
                          </span>
                        </div>

                        {/* Shares */}
                        <div className="flex flex-col items-center">
                          <button 
                            onClick={() => alert('Post link copied to system dashboard paste bins.')}
                            className="p-3.5 bg-black/50 border border-white/10 hover:border-[#7D66FF] rounded-full backdrop-blur-md text-white transition-all"
                          >
                            <Share2 className="w-5 h-5" />
                          </button>
                          <span className="text-[10px] text-white font-bold font-mono mt-1">
                            {reels[activeReelIndex].shares}
                          </span>
                        </div>

                        {/* Creator virtual gifts button */}
                        <div className="flex flex-col items-center">
                          <button 
                            onClick={() => setGiftModalReel(reels[activeReelIndex])}
                            className="p-3.5 bg-gradient-to-tr from-yellow-500/30 to-amber-500/30 border border-yellow-500/40 hover:border-yellow-500 rounded-full backdrop-blur-md text-yellow-400 transition-all"
                            title="Send dynamic virtual gifts"
                          >
                            <Gift className="w-5 h-5" />
                          </button>
                          <span className="text-[10px] text-yellow-300 font-bold font-mono mt-1">
                            🎁 {reels[activeReelIndex].giftsCount}
                          </span>
                        </div>
                      </div>

                      {/* Video scroll slider selectors */}
                      <div className="absolute left-6 bottom-28 flex flex-col space-y-2.5 z-20">
                        {reels.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              setActiveReelIndex(index);
                              setDuetMode(false);
                            }}
                            className={`w-3.5 h-3.5 rounded-full transition-all ${activeReelIndex === index ? 'bg-[#7D66FF] w-7' : 'bg-white/30 hover:bg-white/60'}`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Gift Modal Popup */}
                  {giftModalReel && (
                    <div className="absolute inset-x-4 bottom-4 bg-[#0c0d12] border border-[#1e2330] rounded-3xl p-5 z-30 shadow-2xl animate-slide-up">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-bold text-xs text-yellow-400 flex items-center">
                          <Gift className="w-4 h-4 mr-1.5" />
                          Send Virtual Gift to @{giftModalReel.username}
                        </h4>
                        <button onClick={() => setGiftModalReel(null)} className="text-gray-500 hover:text-white">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-4">
                        In-app monetization engine converts credits directly into creator fiat payouts.
                      </p>
                      <div className="flex space-x-2 items-center mb-4">
                        <select
                          value={giftQuantity}
                          onChange={(e) => setGiftQuantity(Number(e.target.value))}
                          className="bg-[#121212] border border-[#222] rounded-xl text-xs p-2 text-white outline-none"
                        >
                          <option value="1">1 Golden Crown (💎 100 Credits)</option>
                          <option value="5">5 Sparkling Diamonds (💎 500 Credits)</option>
                          <option value="10">10 Elite Space Badges (💎 1000 Credits)</option>
                        </select>
                        <button 
                          onClick={() => sendGiftToCreator(giftModalReel)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-xs px-4 py-2 rounded-xl transition-colors flex-1"
                        >
                          Send Gift
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* Tab 4: AI CREATOR STUDIO (Gemini caption suggestions, content moderation) */}
            {activeTab === 'ai' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Creation Draft Form */}
                <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-6">
                  <div className="flex items-center space-x-3 text-[#7D66FF]">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                    <h3 className="font-bold text-lg text-white">Create ConnectVerse Draft</h3>
                  </div>

                  <div className="space-y-4">
                    {/* Caption generator keyword input */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">AI Caption Keyword Assistant</label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="e.g. Venice canal, beautiful ocean views, morning coffee vibe..."
                          value={creatorKeywords}
                          onChange={(e) => setCreatorKeywords(e.target.value)}
                          className="flex-1 bg-[#121212] border border-[#222] rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-[#7D66FF]"
                        />
                        <button
                          onClick={handleGenerateAiCaption}
                          disabled={isAiGeneratingCaption || !creatorKeywords.trim()}
                          className="bg-[#7D66FF] hover:bg-[#7D66FF]/95 disabled:bg-purple-950/40 text-white font-bold text-xs px-4 rounded-xl transition-colors flex items-center space-x-1"
                        >
                          {isAiGeneratingCaption ? 'Generating...' : '✨ Suggest'}
                        </button>
                      </div>
                    </div>

                    {/* Content text */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Draft Caption</label>
                      <textarea
                        rows={4}
                        placeholder="Edit your post details or wait for Gemini suggested output..."
                        value={creatorDraftCaption}
                        onChange={(e) => setCreatorDraftCaption(e.target.value)}
                        className="w-full bg-[#121212] border border-[#222] rounded-xl p-4 text-xs text-white outline-none focus:border-[#7D66FF] font-mono leading-relaxed"
                      />
                    </div>

                    {/* Location Tag */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Location Tag</label>
                      <input
                        type="text"
                        placeholder="e.g. Rome, Italy"
                        value={creatorDraftLocation}
                        onChange={(e) => setCreatorDraftLocation(e.target.value)}
                        className="w-full bg-[#121212] border border-[#222] rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-[#7D66FF]"
                      />
                    </div>

                    {/* Media File selector simulation */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Attach Media Asset (S3 Public CDN URI)</label>
                      <select
                        value={creatorDraftMedia}
                        onChange={(e) => setCreatorDraftMedia(e.target.value)}
                        className="w-full bg-[#121212] border border-[#222] rounded-xl px-4 py-2.5 text-xs text-white outline-none"
                      >
                        <option value="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80">Gaming setup illustration mockup</option>
                        <option value="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80">Venice Gondola beautiful sunset</option>
                        <option value="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80">Workout dumbells training</option>
                      </select>
                    </div>

                    {/* Interctive Poll builder */}
                    <div className="bg-white/[0.01] border border-white/[0.02] p-4 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-gray-400">
                        <span>📊 Attach Social Poll (Optional)</span>
                        <input 
                          type="checkbox" 
                          onChange={(e) => {
                            if (e.target.checked) setPollQuestion('What fits our theme best?');
                            else setPollQuestion('');
                          }} 
                          className="rounded text-[#7D66FF]" 
                        />
                      </div>
                      {pollQuestion !== '' && (
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="Poll Question..."
                            value={pollQuestion}
                            onChange={(e) => setPollQuestion(e.target.value)}
                            className="w-full bg-[#121212] border border-white/5 p-2 rounded text-xs text-white"
                          />
                          <div className="flex space-x-2">
                            <input
                              type="text"
                              placeholder="Choice A"
                              value={pollOptions[0]}
                              onChange={(e) => setPollOptions([e.target.value, pollOptions[1]])}
                              className="bg-[#121212] border border-white/5 p-2 rounded text-xs text-white flex-1"
                            />
                            <input
                              type="text"
                              placeholder="Choice B"
                              value={pollOptions[1]}
                              onChange={(e) => setPollOptions([pollOptions[0], e.target.value])}
                              className="bg-[#121212] border border-white/5 p-2 rounded text-xs text-white flex-1"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex space-x-3 pt-2">
                      <button
                        onClick={handleAiSafetyCheck}
                        disabled={isAiCheckingSafety || !creatorDraftCaption.trim()}
                        className="bg-white/10 hover:bg-white/15 text-white font-bold text-xs px-4 py-3 rounded-xl transition-all flex items-center space-x-1"
                      >
                        {isAiCheckingSafety ? 'Checking Safety...' : '🛡️ AI Trust Check'}
                      </button>

                      <button
                        onClick={handleSaveDraft}
                        className="bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 border border-indigo-500/20 font-bold text-xs px-4 py-3 rounded-xl"
                      >
                        💾 Save Draft
                      </button>

                      <button
                        onClick={handlePublishDraft}
                        disabled={!creatorDraftCaption.trim()}
                        className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 disabled:opacity-40 text-white font-bold text-xs py-3 rounded-xl transition-opacity flex items-center justify-center space-x-1"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Publish Globally</span>
                      </button>
                    </div>

                    {draftSavedMessage && (
                      <p className="text-[10px] text-green-400 font-mono text-center animate-pulse">{draftSavedMessage}</p>
                    )}
                  </div>
                </div>

                {/* Right Panel: AI Response, Safety scoring results, and Monetization statistics */}
                <div className="space-y-8">
                  
                  {/* AI Safety and Moderation Verification Scorecard */}
                  {aiSafetyReport ? (
                    <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold tracking-widest uppercase text-gray-500">AI Safety Scorecard</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${aiSafetyReport.approved ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                          {aiSafetyReport.approved ? 'APPROVED' : 'REJECTED / FLAGGED'}
                        </span>
                      </div>

                      <div className="p-4 bg-[#121212] rounded-2xl border border-white/[0.03]">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs text-gray-400">Overall Toxicity Probability:</span>
                          <span className="text-sm font-extrabold text-[#7D66FF]">{aiSafetyReport.toxicityScore}%</span>
                        </div>
                        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full transition-all duration-300" style={{ width: `${aiSafetyReport.toxicityScore}%` }} />
                        </div>
                      </div>

                      <p className="text-xs text-gray-300 italic leading-relaxed">
                        &ldquo;{aiSafetyReport.reason}&rdquo;
                      </p>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-white/[0.01] border border-white/[0.03] p-3 rounded-xl text-center">
                          <span className="text-[9px] text-gray-500 uppercase font-mono block">Spam Index</span>
                          <span className="text-xs font-bold text-white mt-1 block">{aiSafetyReport.categories?.spam || 0}%</span>
                        </div>
                        <div className="bg-white/[0.01] border border-white/[0.03] p-3 rounded-xl text-center">
                          <span className="text-[9px] text-gray-500 uppercase font-mono block">Hate Speech</span>
                          <span className="text-xs font-bold text-white mt-1 block">{aiSafetyReport.categories?.hateSpeech || 0}%</span>
                        </div>
                        <div className="bg-white/[0.01] border border-white/[0.03] p-3 rounded-xl text-center">
                          <span className="text-[9px] text-gray-500 uppercase font-mono block">Adult Matter</span>
                          <span className="text-xs font-bold text-white mt-1 block">{aiSafetyReport.categories?.adultContent || 0}%</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-8 text-center flex flex-col items-center justify-center h-48 text-gray-500">
                      <ShieldAlert className="w-12 h-12 text-[#7D66FF] opacity-30 mb-2 animate-pulse" />
                      <p className="text-xs">Select "AI Trust Check" to trigger the Gemini real-time safety classification API.</p>
                    </div>
                  )}

                  {/* Creator Monetization Summary Hub */}
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-6">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold tracking-widest uppercase text-gray-500">Subscription & Earnings Ledger</h4>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#7D66FF] bg-[#7D66FF]/10 px-2 py-0.5 rounded border border-[#7D66FF]/20">Active Payout Portal</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/[0.01] border border-white/[0.03] p-4 rounded-2xl">
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Monthly Creator Earnings</p>
                        <h4 className="text-2xl font-black text-white flex items-center">
                          <DollarSign className="w-5 h-5 text-[#7D66FF]" />
                          {creatorStats.monthlyEarnings.toLocaleString()}
                        </h4>
                      </div>
                      <div className="bg-white/[0.01] border border-white/[0.03] p-4 rounded-2xl">
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Subscribers Count</p>
                        <h4 className="text-2xl font-black text-white flex items-center">
                          <Users className="w-5 h-5 text-indigo-400" />
                          {creatorStats.subscribersCount.toLocaleString()}
                        </h4>
                      </div>
                    </div>

                    {/* Subscription tier purchase interface simulation */}
                    <div className="border-t border-white/[0.03] pt-4 space-y-3">
                      <p className="text-xs font-bold text-gray-300">Monetization Premium Options</p>
                      <div className="space-y-2">
                        <div className="p-3 bg-gradient-to-r from-purple-950/20 to-indigo-950/20 border border-purple-500/20 rounded-xl flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-white block">Elite Subscription Tier</span>
                            <span className="text-[10px] text-gray-400">Unlock AI filter tools & creator analysis</span>
                          </div>
                          <button 
                            onClick={() => alert('Successfully joined elite! Webhook tokens registered.')}
                            className="bg-[#7D66FF] hover:bg-[#7D66FF]/80 text-white font-bold text-[10px] px-3.5 py-1.5 rounded-lg transition-colors"
                          >
                            $19.99/mo
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Tab 5: ADMIN MODERATION PANEL */}
            {activeTab === 'admin' && (
              <div className="space-y-8">
                
                {/* Search / Filters and quick stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-5 text-center">
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block mb-1">Open Reports Pending</span>
                    <h4 className="text-3xl font-black text-red-500 font-mono">{reports.filter(r => r.status === 'pending').length}</h4>
                  </div>
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-5 text-center">
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block mb-1">Automated AI Blocks Today</span>
                    <h4 className="text-3xl font-black text-green-400 font-mono">142</h4>
                  </div>
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-5 text-center">
                    <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block mb-1">System Health Status</span>
                    <h4 className="text-3xl font-black text-blue-400 font-mono">100% LIVE</h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  
                  {/* Pending safety reports database list */}
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-4">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500">
                      In-Inbox User Report Tickets
                    </h3>

                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                      {reports.map((rep) => (
                        <div key={rep.id} className="p-4 bg-[#121212] border border-white/[0.03] rounded-2xl space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-red-400 font-bold bg-red-950/20 px-2 py-0.5 rounded uppercase font-mono">
                              {rep.type} flagged
                            </span>
                            <span className="text-gray-500 font-mono text-[10px]">
                              {new Date(rep.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          
                          <p className="text-xs italic text-gray-400">
                            &ldquo;{rep.contentSnippet}&rdquo;
                          </p>

                          <div className="text-[10px] text-gray-500 font-mono">
                            <span>Reporter: @{rep.reporter}</span> | <span>Reason: <strong>{rep.reason}</strong></span>
                          </div>

                          <div className="flex space-x-2 pt-1">
                            {rep.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => handleResolveTicket(rep.id, 'resolved')}
                                  className="flex-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/20 font-bold text-[10px] py-1.5 rounded-xl transition-colors"
                                >
                                  🚨 BAN / TAKE DOWN
                                </button>
                                <button
                                  onClick={() => handleResolveTicket(rep.id, 'dismissed')}
                                  className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-[10px] py-1.5 rounded-xl transition-colors"
                                >
                                  Dismiss / Keep Safe
                                </button>
                              </>
                            ) : (
                              <span className="text-[10px] font-bold text-gray-400 uppercase font-mono tracking-wider">
                                ✓ TICKET STATUS: {rep.status.toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Realtime AI Interactive Moderation Playground */}
                  <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-4">
                    <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500">
                      Real-time Heuristic & Toxicity Tester
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Analyze suspicious text messages, comments, captions, or descriptions directly against the active Gemini Safety parameters.
                    </p>

                    <div className="space-y-4">
                      <textarea
                        rows={4}
                        placeholder="Paste message contents here to analyze safety indexes..."
                        value={toxicityTestInput}
                        onChange={(e) => setToxicityTestInput(e.target.value)}
                        className="w-full bg-[#121212] border border-[#222] rounded-xl p-4 text-xs text-white outline-none focus:border-[#7D66FF] font-mono leading-relaxed"
                      />
                      <button
                        onClick={handleTestToxicity}
                        disabled={isTestingToxicity || !toxicityTestInput.trim()}
                        className="w-full bg-[#7D66FF] hover:bg-[#7D66FF]/90 text-white font-bold text-xs py-2.5 rounded-xl transition-all"
                      >
                        {isTestingToxicity ? 'Querying Gemini Pipeline...' : 'Run Diagnostics Verification'}
                      </button>

                      {toxicityTestResult && (
                        <div className="p-4 bg-white/[0.01] border border-white/[0.03] rounded-2xl space-y-3 animate-fade-in text-xs">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-300">Toxicity Index:</span>
                            <span className="font-mono text-purple-400 font-extrabold">{toxicityTestResult.toxicityScore}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-gray-300">Compliance Decision:</span>
                            <span className={`font-bold ${toxicityTestResult.approved ? 'text-green-400' : 'text-red-400'}`}>
                              {toxicityTestResult.approved ? 'APPROVED' : 'REJECTED'}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-400 font-serif italic">
                            &ldquo;{toxicityTestResult.reason}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Tab 6: TECHNICAL ARCHITECTURE & SCALABILITY METRICS */}
            {activeTab === 'architecture' && (
              <div className="space-y-8">
                
                {/* Big Info Banner */}
                <div className="p-6 bg-[#0B0B0B] border border-dashed border-[#7D66FF]/30 rounded-3xl text-xs space-y-3 leading-relaxed">
                  <h3 className="font-bold text-white flex items-center text-sm">
                    <Info className="w-5 h-5 text-[#7D66FF] mr-2" />
                    ConnectVerse Scalability Specification for 100M+ Active Users
                  </h3>
                  <p className="text-gray-400">
                    This schematic document outlines the engineering architecture designed for ConnectVerse global communications.
                    All tables are live projections modeled from PostgreSQL entity parameters.
                  </p>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                      <span className="text-gray-500 text-[10px] block font-mono">MESSAGE BROKERS</span>
                      <strong className="text-white">Apache Kafka Clusters</strong>
                    </div>
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                      <span className="text-gray-500 text-[10px] block font-mono">CACHING LAYER</span>
                      <strong className="text-white">Redis Cluster Shards</strong>
                    </div>
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                      <span className="text-gray-500 text-[10px] block font-mono">E2EE PROTOCOL</span>
                      <strong className="text-white">Double Ratchet (Signal)</strong>
                    </div>
                    <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                      <span className="text-gray-500 text-[10px] block font-mono">DATABASE MODEL</span>
                      <strong className="text-white">PostgreSQL (Partitions)</strong>
                    </div>
                  </div>
                </div>

                {/* DB Table Schemas */}
                <div className="space-y-6">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 flex items-center">
                    <Database className="w-4 h-4 mr-2 text-[#7D66FF]" />
                    PostgreSQL Table Schemas Model
                  </h3>

                  <div className="grid grid-cols-1 gap-8">
                    {dbSchemas.map((schema) => (
                      <div key={schema.name} className="bg-[#080808] border border-[#1e2330] rounded-3xl overflow-hidden">
                        <div className="p-4 bg-white/[0.01] border-b border-white/[0.03] flex justify-between items-center">
                          <span className="text-xs font-bold text-white font-mono flex items-center">
                            <Layers className="w-4 h-4 mr-2 text-indigo-400" />
                            Table: <strong className="text-[#7D66FF] ml-1">{schema.name}</strong>
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono uppercase">PRIMARY KEY CLUSTER</span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-white/[0.02] text-gray-400 border-b border-white/[0.03]">
                                <th className="p-3.5 pl-6">Column Name</th>
                                <th className="p-3.5">Data Type</th>
                                <th className="p-3.5">Constraints</th>
                                <th className="p-3.5 pr-6">Description</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.02]">
                              {schema.fields.map((field) => (
                                <tr key={field.name} className="hover:bg-white/[0.01] transition-colors">
                                  <td className="p-3.5 pl-6 font-mono text-[#7D66FF] font-semibold">{field.name}</td>
                                  <td className="p-3.5 font-mono text-gray-300">{field.type}</td>
                                  <td className="p-3.5 text-indigo-400 font-mono text-[10px]">{field.constraints || 'NULLABLE'}</td>
                                  <td className="p-3.5 pr-6 text-gray-400 leading-relaxed">{field.description}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 100M+ Scalability Architectural Blueprint documentation text */}
                <div className="bg-[#080808] border border-[#1e2330] rounded-3xl p-6 space-y-6">
                  <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400 flex items-center">
                    <Server className="w-4 h-4 mr-2 text-[#7D66FF]" />
                    High-Throughput Scaling Roadmap Specification
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-300 leading-relaxed">
                    <div className="space-y-3 bg-[#121212] p-5 rounded-2xl border border-white/[0.03]">
                      <strong className="text-white block text-sm border-b border-white/[0.05] pb-2">1. Live WebSockets & RTC Stream Scaling</strong>
                      <p>
                        To scale real-time message exchange and VoIP status packets, ConnectVerse operates distributed node servers connected via a Redis Pub/Sub backplane. 
                        This ensures immediate message routing regardless of the server connection location.
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400">
                        <li>Connection offloading using NGINX / Envoy proxy layers.</li>
                        <li>Backplane stream queues handled by Redis Shards (12.8M operations/sec max).</li>
                        <li>Failover fallback redirects to long-polling HTTP channels automatically.</li>
                      </ul>
                    </div>

                    <div className="space-y-3 bg-[#121212] p-5 rounded-2xl border border-white/[0.03]">
                      <strong className="text-white block text-sm border-b border-white/[0.05] pb-2">2. Distributed Database Sharding</strong>
                      <p>
                        PostgreSQL functions as our primary ACID transaction engine. Large tables (Messages, Reels, Posts) are partitioned using range-based timestamp slicing.
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400">
                        <li>Logical database replication sets read-replicas close to geographically isolated clients.</li>
                        <li>High performance indexing utilizing GIN triggers for chat searching.</li>
                        <li>Cold storage migrations transfer media metadata onto secure multi-tier Glacier buckets.</li>
                      </ul>
                    </div>

                    <div className="space-y-3 bg-[#121212] p-5 rounded-2xl border border-white/[0.03]">
                      <strong className="text-white block text-sm border-b border-white/[0.05] pb-2">3. Infinite Short Video Delivery (TikTok style)</strong>
                      <p>
                        Reel streams are segmented to 4-second chunk intervals (using HLS/DASH formats) hosted in public Edge CDN clusters.
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400">
                        <li>Intelligent recommendation engine pre-fetches the next three short videos based on user swipe trajectories.</li>
                        <li>Low latency transcoding pipelines (AWS Elemental MediaConvert proxy wrappers).</li>
                        <li>Real-time virtual gifts conversions are tracked in audit ledger stores.</li>
                      </ul>
                    </div>

                    <div className="space-y-3 bg-[#121212] p-5 rounded-2xl border border-white/[0.03]">
                      <strong className="text-white block text-sm border-b border-white/[0.05] pb-2">4. Signal E2E Encrypted Double Ratchet Engine</strong>
                      <p>
                        Security is handled using prekey-bundles dispatched securely. Message envelopes are decrypted exclusively inside sandboxed client-side memory spaces.
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-400">
                        <li>Perfect forward secrecy guarantees that compromised sessions do not expose historic logs.</li>
                        <li>Metadata stripping safeguards user identities, location telemetry and headers.</li>
                        <li>Ephemeral TTL storage registers automatically purge self-destruct packets.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        </main>

        {/* Persistent Right Panel (Telegram-style stories quick preview, alerts feed) */}
        <aside className="hidden xl:flex w-96 flex-col bg-[#080808] border-l border-[#1e2330] text-xs justify-between h-screen sticky top-0 text-gray-300">
          
          <div className="flex-1 flex flex-col overflow-hidden">
            
            {/* Quick Profile Overview */}
            <div className="p-6 border-b border-[#1e2330] bg-[#0c0d12]/30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">Authorized Profile</span>
                <span className="text-[10px] text-[#7D66FF] font-semibold bg-[#7D66FF]/10 px-2 py-0.5 rounded border border-[#7D66FF]/20 font-mono">
                  MFA ACTIVE
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={currentUser.avatar} alt="Current profile" className="w-14 h-14 rounded-full border-2 border-[#7D66FF] object-cover" />
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#080808]"></span>
                </div>
                <div>
                  <h4 className="font-bold text-white flex items-center text-sm">
                    {currentUser.displayName}
                    <CheckCircle className="w-3.5 h-3.5 text-blue-400 ml-1" />
                  </h4>
                  <p className="text-[10px] text-gray-400 font-mono">@{currentUser.username}</p>
                </div>
              </div>

              <p className="text-[11px] text-gray-400 italic mt-3 leading-relaxed">
                &ldquo;{currentUser.bio}&rdquo;
              </p>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/[0.03] text-center font-mono">
                <div>
                  <span className="text-white font-bold">{currentUser.followersCount.toLocaleString()}</span>
                  <span className="text-[9px] text-gray-500 block">FOLLOWERS</span>
                </div>
                <div>
                  <span className="text-white font-bold">{currentUser.followingCount.toLocaleString()}</span>
                  <span className="text-[9px] text-gray-500 block">FOLLOWING</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Notifications / Activity feed */}
            <div className="flex-1 flex flex-col overflow-hidden p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">System Live Activity Feed</span>
                <span className="text-[10px] text-gray-400 hover:text-white cursor-pointer font-semibold">VIEW ALL</span>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4">
                <div className="p-3 bg-[#121212] border border-white/[0.03] rounded-2xl flex items-start space-x-3">
                  <span className="bg-[#7D66FF]/10 text-[#7D66FF] p-2 rounded-xl">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                  <div>
                    <strong className="text-white block font-medium">Reel Trending Spurt</strong>
                    <p className="text-gray-400 mt-0.5">Your mountain flight reel has hit 120K views in under 4 hours! 🏔️✨</p>
                    <span className="text-[9px] text-gray-500 block mt-1 font-mono">15m ago</span>
                  </div>
                </div>

                <div className="p-3 bg-[#121212] border border-white/[0.03] rounded-2xl flex items-start space-x-3">
                  <span className="bg-green-500/10 text-green-400 p-2 rounded-xl">
                    <Check className="w-4 h-4" />
                  </span>
                  <div>
                    <strong className="text-white block font-medium">Subscription Payout Dispatched</strong>
                    <p className="text-gray-400 mt-0.5">Stripe payout pipeline successfully processed $412.50 USD to your ledger.</p>
                    <span className="text-[9px] text-gray-500 block mt-1 font-mono">1h ago</span>
                  </div>
                </div>

                <div className="p-3 bg-[#121212] border border-white/[0.03] rounded-2xl flex items-start space-x-3">
                  <span className="bg-red-500/10 text-red-400 p-2 rounded-xl">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <div>
                    <strong className="text-white block font-medium">Moderation Ticket Registered</strong>
                    <p className="text-gray-400 mt-0.5">A content post by user @marcus_fit was flagged for analysis by our automated system.</p>
                    <span className="text-[9px] text-gray-500 block mt-1 font-mono">2h ago</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Secure Monetization Upgrade CTA */}
          <div className="p-6 bg-[#0B0B0B] border-t border-[#1e2330]">
            <div className="bg-gradient-to-r from-[#7D66FF]/10 to-[#FF66CC]/10 p-5 rounded-2xl border border-[#7D66FF]/20 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#7D66FF] mb-1 font-mono tracking-widest">CONNECTVERSE ELITE</div>
                <div className="text-[10px] text-gray-400">Unlock advanced AI and higher payout rates.</div>
              </div>
              <button 
                onClick={() => alert('ConnectVerse Elite payment portal requested.')}
                className="bg-white hover:bg-gray-200 text-black text-[10px] font-bold px-3 py-2 rounded-xl transition-colors"
              >
                JOIN NOW
              </button>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
}
