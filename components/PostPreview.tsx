
import React from 'react';
import type { PageDetails, Post, PollPost, EventPost, ImagePost, TextPost } from '../types';
import { PostType } from '../types';
import TextIcon from './icons/TextIcon';
import PhotoIcon from './icons/PhotoIcon';
import PollIcon from './icons/PollIcon';
import EventIcon from './icons/EventIcon';

interface PostPreviewProps {
  pageDetails: PageDetails;
  posts: Post[];
}

const PostHeader: React.FC<{ pageDetails: PageDetails; post: Post }> = ({ pageDetails, post }) => {
    const getIcon = () => {
        switch(post.type) {
            case PostType.TEXT: return <TextIcon className="w-4 h-4 text-gray-500" />;
            case PostType.IMAGE: return <PhotoIcon className="w-4 h-4 text-gray-500" />;
            case PostType.POLL: return <PollIcon className="w-4 h-4 text-gray-500" />;
            case PostType.EVENT: return <EventIcon className="w-4 h-4 text-gray-500" />;
        }
    };

    return (
        <div className="flex items-center space-x-3 p-4">
            <img className="w-10 h-10 rounded-full object-cover bg-gray-200" src={pageDetails.profilePictureUrl || 'https://picsum.photos/50/50'} alt="Profile" />
            <div>
                <p className="font-bold text-gray-800">{pageDetails.name || 'Page Name'}</p>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <span>{post.timestamp}</span>
                    <span>·</span>
                    {getIcon()}
                </div>
            </div>
        </div>
    );
};


const PostCard: React.FC<{ pageDetails: PageDetails; post: Post }> = ({ pageDetails, post }) => {
  const renderContent = () => {
    switch (post.type) {
      case PostType.TEXT:
        const textPost = post as TextPost;
        return <p className="px-4 pb-4 whitespace-pre-wrap">{textPost.content}</p>;
      case PostType.IMAGE:
        const imagePost = post as ImagePost;
        return (
          <div>
            <p className="px-4 pb-2 whitespace-pre-wrap">{imagePost.caption}</p>
            <img src={imagePost.imageUrl} alt="Generated post" className="w-full object-cover" />
          </div>
        );
      case PostType.POLL:
        const pollPost = post as PollPost;
        return (
          <div className="px-4 pb-4 space-y-2">
            <p className="font-semibold">{pollPost.question}</p>
            <div className="space-y-2">
              {pollPost.options.map((option, index) => (
                <div key={index} className="border border-gray-300 rounded-md p-2 hover:bg-gray-50 cursor-pointer">
                  {option}
                </div>
              ))}
            </div>
          </div>
        );
      case PostType.EVENT:
        const eventPost = post as EventPost;
        return (
          <div className="px-4 pb-4 space-y-2">
            <div className="border-l-4 border-blue-500 pl-3">
              <p className="text-xs text-gray-500">EVENT</p>
              <h3 className="text-xl font-bold text-gray-800">{eventPost.title}</h3>
            </div>
            <p className="whitespace-pre-wrap pt-2">{eventPost.description}</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md mb-4">
        <PostHeader pageDetails={pageDetails} post={post} />
        {renderContent()}
    </div>
  );
};


const PostPreview: React.FC<PostPreviewProps> = ({ pageDetails, posts }) => {
  return (
    <div className="bg-gray-200 p-2 md:p-4 rounded-lg h-full overflow-y-auto">
      <div className="max-w-xl mx-auto">
        {/* Page Header */}
        <div className="bg-white rounded-t-lg shadow-md overflow-hidden">
          <div className="relative">
            {pageDetails.coverPhotoUrl ? (
              <img src={pageDetails.coverPhotoUrl} alt="Cover" className="w-full h-48 object-cover" />
            ) : (
              <div className="w-full h-48 bg-gray-300 flex items-center justify-center text-gray-500">Cover Photo</div>
            )}
            <div className="absolute -bottom-12 left-6">
              {pageDetails.profilePictureUrl ? (
                <img src={pageDetails.profilePictureUrl} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-white" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gray-400 border-4 border-white flex items-center justify-center text-white">Profile</div>
              )}
            </div>
          </div>
          <div className="pt-14 px-6 pb-4">
            <h2 className="text-2xl font-bold">{pageDetails.name || 'Your Page Name'}</h2>
            <p className="text-gray-600 text-sm mt-1">{pageDetails.description || 'Your page description will appear here.'}</p>
          </div>
        </div>
        
        {/* Posts */}
        <div className="mt-4">
            {posts.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                    <p>Your generated posts will appear here.</p>
                </div>
            ) : (
                posts.map(post => <PostCard key={post.id} pageDetails={pageDetails} post={post} />)
            )}
        </div>
      </div>
    </div>
  );
};

export default PostPreview;
