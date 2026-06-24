export type ChatType = 'one-to-one' | 'group' | 'channel';
export type MediaType = 'text' | 'image' | 'voice' | 'document';

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  coverPhoto?: string;
  bio?: string;
  isVerified?: boolean;
  followersCount: number;
  followingCount: number;
  privacy: 'public' | 'private';
  twoFactorEnabled?: boolean;
}

export interface Chat {
  id: string;
  type: ChatType;
  name: string;
  avatar: string;
  isEncrypted: boolean;
  isPinned: boolean;
  unreadCount: number;
  typingUser?: string;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: MediaType;
  mediaUrl?: string;
  audioDuration?: number; // for voice messages
  isRead: boolean;
  reaction?: string;
  isDisappearing?: boolean;
  disappearTimer?: number; // seconds
  scheduledTime?: string; // ISO string
}

export interface Comment {
  id: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  media: string[];
  caption: string;
  location?: string;
  hashtags: string[];
  likes: number;
  hasLiked?: boolean;
  comments: Comment[];
  timestamp: string;
  isSaved?: boolean;
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  media: string;
  timestamp: string;
  expiresAt: string;
  replies: { username: string; text: string }[];
}

export interface Reel {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  videoUrl: string;
  thumbnailUrl: string;
  caption: string;
  musicTitle: string;
  likes: number;
  hasLiked?: boolean;
  shares: number;
  commentsCount: number;
  giftsCount: number;
}

export interface CreatorStats {
  totalViews: number;
  totalLikes: number;
  totalShares: number;
  monthlyEarnings: number;
  subscribersCount: number;
  viewsHistory: { name: string; views: number; earnings: number }[];
}

export interface ReportTicket {
  id: string;
  reportedId: string;
  type: 'post' | 'user' | 'reel' | 'comment';
  reason: string;
  reporter: string;
  status: 'pending' | 'resolved' | 'dismissed';
  timestamp: string;
  contentSnippet: string;
}

export interface SchemaField {
  name: string;
  type: string;
  constraints?: string;
  description: string;
}

export interface TableSchema {
  name: string;
  fields: SchemaField[];
}
