
export enum PostType {
  TEXT = 'Text',
  IMAGE = 'Image',
  POLL = 'Poll',
  EVENT = 'Event',
}

export interface BasePost {
  id: string;
  type: PostType;
  timestamp: string;
}

export interface TextPost extends BasePost {
  type: PostType.TEXT;
  content: string;
}

export interface ImagePost extends BasePost {
  type: PostType.IMAGE;
  caption: string;
  imageUrl: string;
}

export interface PollPost extends BasePost {
  type: PostType.POLL;
  question: string;
  options: string[];
}

export interface EventPost extends BasePost {
  type: PostType.EVENT;
  title: string;
  description: string;
}

export type Post = TextPost | ImagePost | PollPost | EventPost;

export interface PageDetails {
  name: string;
  topic: string;
  description: string;
  profilePictureUrl: string;
  coverPhotoUrl: string;
}
