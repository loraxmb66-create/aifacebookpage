
import React, { useState } from 'react';
import Header from './components/Header';
import PageSetup from './components/PageSetup';
import PostCreator from './components/PostCreator';
import PostPreview from './components/PostPreview';
// FIX: Import specific post types to correctly type new post objects.
import { PageDetails, Post, PostType, TextPost, ImagePost, PollPost, EventPost } from './types';
import * as geminiService from './services/geminiService';

const App: React.FC = () => {
    const [pageDetails, setPageDetails] = useState<PageDetails>({
        name: '',
        topic: '',
        description: '',
        profilePictureUrl: '',
        coverPhotoUrl: '',
    });

    const [posts, setPosts] = useState<Post[]>([]);

    const [loadingStates, setLoadingStates] = useState({
        description: false,
        profilePic: false,
        coverPhoto: false,
        post: false,
    });

    const handleGenerateDescription = async () => {
        setLoadingStates(prev => ({ ...prev, description: true }));
        try {
            const desc = await geminiService.generatePageDescription(pageDetails.name, pageDetails.topic);
            setPageDetails(prev => ({ ...prev, description: desc }));
        } catch (error) {
            alert(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setLoadingStates(prev => ({ ...prev, description: false }));
        }
    };
    
    const handleGenerateProfilePic = async () => {
        setLoadingStates(prev => ({ ...prev, profilePic: true }));
        try {
            const prompt = `A modern, clean logo for a Facebook page about ${pageDetails.topic}. Minimalist, iconic design.`;
            const url = await geminiService.generateImage(prompt, '1:1');
            setPageDetails(prev => ({ ...prev, profilePictureUrl: url }));
        } catch (error) {
            alert(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setLoadingStates(prev => ({ ...prev, profilePic: false }));
        }
    };
    
    const handleGenerateCoverPhoto = async () => {
        setLoadingStates(prev => ({ ...prev, coverPhoto: true }));
        try {
            const prompt = `A beautiful and engaging Facebook cover photo for a page about ${pageDetails.topic}. Visually appealing, high quality, professional photography.`;
            const url = await geminiService.generateImage(prompt, '16:9');
            setPageDetails(prev => ({ ...prev, coverPhotoUrl: url }));
        } catch (error) {
            alert(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setLoadingStates(prev => ({ ...prev, coverPhoto: false }));
        }
    };

    const handleGeneratePost = async (type: PostType, prompt: string) => {
        setLoadingStates(prev => ({ ...prev, post: true }));
        try {
            let newPost: Omit<Post, 'id' | 'timestamp'>;
            switch(type) {
                // FIX: Use intermediate typed variables to avoid excess property errors when assigning an object literal to the union type `newPost`.
                case PostType.TEXT: {
                    const content = await geminiService.generateTextPost(pageDetails.topic, prompt);
                    const postData: Omit<TextPost, 'id' | 'timestamp'> = { type: PostType.TEXT, content };
                    newPost = postData;
                    break;
                }
                case PostType.IMAGE: {
                    const { caption, imageUrl } = await geminiService.generateImagePost(pageDetails.topic, prompt);
                    const postData: Omit<ImagePost, 'id' | 'timestamp'> = { type: PostType.IMAGE, caption, imageUrl };
                    newPost = postData;
                    break;
                }
                case PostType.POLL: {
                    const { question, options } = await geminiService.generatePollQuestion(pageDetails.topic, prompt);
                    const postData: Omit<PollPost, 'id' | 'timestamp'> = { type: PostType.POLL, question, options };
                    newPost = postData;
                    break;
                }
                case PostType.EVENT: {
                    const { title, description } = await geminiService.generateEventAnnouncement(pageDetails.topic, prompt);
                    const postData: Omit<EventPost, 'id' | 'timestamp'> = { type: PostType.EVENT, title, description };
                    newPost = postData;
                    break;
                }
                default:
                    throw new Error("Invalid post type");
            }

            const finalPost: Post = {
                ...newPost,
                id: crypto.randomUUID(),
                timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
            } as Post;

            setPosts(prev => [finalPost, ...prev]);

        } catch (error) {
            alert(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setLoadingStates(prev => ({ ...prev, post: false }));
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-8">
                        <PageSetup 
                            pageDetails={pageDetails} 
                            setPageDetails={setPageDetails} 
                            onGenerateDescription={handleGenerateDescription}
                            onGenerateProfilePic={handleGenerateProfilePic}
                            onGenerateCoverPhoto={handleGenerateCoverPhoto}
                            loadingStates={{
                                description: loadingStates.description,
                                profilePic: loadingStates.profilePic,
                                coverPhoto: loadingStates.coverPhoto
                            }}
                        />
                        <PostCreator 
                            onGeneratePost={handleGeneratePost}
                            isGeneratingPost={loadingStates.post}
                            pageTopic={pageDetails.topic}
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <PostPreview pageDetails={pageDetails} posts={posts} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
