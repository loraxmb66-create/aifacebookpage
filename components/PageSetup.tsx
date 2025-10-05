
import React, { useState } from 'react';
import type { PageDetails } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface PageSetupProps {
  pageDetails: PageDetails;
  setPageDetails: React.Dispatch<React.SetStateAction<PageDetails>>;
  onGenerateDescription: () => Promise<void>;
  onGenerateProfilePic: () => Promise<void>;
  onGenerateCoverPhoto: () => Promise<void>;
  loadingStates: {
    description: boolean;
    profilePic: boolean;
    coverPhoto: boolean;
  };
}

const PageSetup: React.FC<PageSetupProps> = ({
  pageDetails,
  setPageDetails,
  onGenerateDescription,
  onGenerateProfilePic,
  onGenerateCoverPhoto,
  loadingStates,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPageDetails(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">1. Page Setup</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Page Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={pageDetails.name}
            onChange={handleInputChange}
            placeholder="e.g., The Cozy Corner Bakery"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">Page Topic</label>
          <input
            type="text"
            id="topic"
            name="topic"
            value={pageDetails.topic}
            onChange={handleInputChange}
            placeholder="e.g., Homemade baked goods and coffee"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="space-y-3">
        <button
          onClick={onGenerateDescription}
          disabled={!pageDetails.name || !pageDetails.topic || loadingStates.description}
          className="w-full flex justify-center items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {loadingStates.description ? <LoadingSpinner /> : 'Generate Page Description'}
        </button>
        <button
          onClick={onGenerateProfilePic}
          disabled={!pageDetails.topic || loadingStates.profilePic}
          className="w-full flex justify-center items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {loadingStates.profilePic ? <LoadingSpinner /> : 'Generate Profile Picture (1:1)'}
        </button>
        <button
          onClick={onGenerateCoverPhoto}
          disabled={!pageDetails.topic || loadingStates.coverPhoto}
          className="w-full flex justify-center items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {loadingStates.coverPhoto ? <LoadingSpinner /> : 'Generate Cover Photo (16:9)'}
        </button>
      </div>
    </div>
  );
};

export default PageSetup;
