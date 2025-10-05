
import React, { useState } from 'react';
import { PostType } from '../types';
import LoadingSpinner from './LoadingSpinner';
import TextIcon from './icons/TextIcon';
import PhotoIcon from './icons/PhotoIcon';
import PollIcon from './icons/PollIcon';
import EventIcon from './icons/EventIcon';

interface PostCreatorProps {
  onGeneratePost: (type: PostType, prompt: string) => Promise<void>;
  isGeneratingPost: boolean;
  pageTopic: string;
}

const postTypes = [
  { type: PostType.TEXT, icon: TextIcon },
  { type: PostType.IMAGE, icon: PhotoIcon },
  { type: PostType.POLL, icon: PollIcon },
  { type: PostType.EVENT, icon: EventIcon },
];

const PostCreator: React.FC<PostCreatorProps> = ({ onGeneratePost, isGeneratingPost, pageTopic }) => {
  const [selectedType, setSelectedType] = useState<PostType>(PostType.TEXT);
  const [prompt, setPrompt] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGeneratePost(selectedType, prompt);
    }
  };

  const getPlaceholderText = () => {
    switch (selectedType) {
      case PostType.TEXT: return "e.g., A special offer for this weekend...";
      case PostType.IMAGE: return "e.g., A picture of our new seasonal latte...";
      case PostType.POLL: return "e.g., Ask customers what their favorite cookie is...";
      case PostType.EVENT: return "e.g., Announce a live music night this Friday...";
      default: return "What's on your mind?";
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">2. Create a Post</h2>
      <div className="flex border-b">
        {postTypes.map(({ type, icon: Icon }) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`flex-1 flex items-center justify-center space-x-2 p-3 text-sm font-medium transition-colors duration-200 ${
              selectedType === type
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{type}</span>
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">
            Post Idea / Prompt
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={getPlaceholderText()}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={!prompt.trim() || isGeneratingPost || !pageTopic}
          className="w-full flex justify-center items-center bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition duration-200 disabled:bg-green-300 disabled:cursor-not-allowed"
        >
          {isGeneratingPost ? <LoadingSpinner /> : `Generate ${selectedType} Post`}
        </button>
        {!pageTopic && <p className="text-xs text-center text-red-500">Please set a Page Topic in Step 1 before creating posts.</p>}
      </form>
    </div>
  );
};

export default PostCreator;
