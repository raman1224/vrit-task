'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, User, Mail, Building2, AlertCircle } from 'lucide-react';
import { api } from '@/lib/api';
import { Post, User as UserType } from '@/types';
import { useUserStore } from '@/store/userStore';
import AddPostForm from '@/components/dashboard/AddPostForm';
import PostCard from '@/components/dashboard/PostCard';

export default function UserPostsPage() {
  const params = useParams();
  const router = useRouter();
  const userId = parseInt(params.userId as string);
  
  const [user, setUser] = useState<UserType | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { localPosts, loadLocalPosts } = useUserStore();
  
  useEffect(() => {
    loadLocalPosts();
  }, [loadLocalPosts]);
  
  useEffect(() => {
    const fetchUserAndPosts = async () => {
      try {
        setLoading(true);
        
        // Fetch all users and find the specific user
        const users = await api.getUsers();
        const foundUser = users.find(u => u.id === userId);
        
        if (!foundUser) {
          setError('User not found');
          setLoading(false);
          return;
        }
        
        setUser(foundUser);
        
        // Fetch user posts
        const userPosts = await api.getUserPosts(userId);
        setPosts(userPosts);
        
      } catch (err) {
        setError('Failed to load user data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    if (userId) {
      fetchUserAndPosts();
    }
  }, [userId]);
  
  // Combine API posts with local posts for this user
  const allPosts = [
    ...localPosts.filter(post => post.userId === userId),
    ...posts
  ];
  
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading user posts...</p>
      </div>
    );
  }
  
  if (error || !user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-red-50 dark:bg-red-900/20 rounded-xl">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Error</h2>
          <p className="text-gray-600 dark:text-gray-400">{error || 'User not found'}</p>
          <button
            onClick={() => router.back()}
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 md:pb-8">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition mb-6"
      >
        <ArrowLeft size={20} />
        <span>Back to Dashboard</span>
      </motion.button>
      
      {/* User Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-8"
      >
        <div className="h-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <div className="relative px-6 pb-6">
          <div className="flex items-end -mt-12 mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-2xl flex items-center justify-center border-4 border-white dark:border-gray-800">
              <User className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
            
            <div className="ml-4 flex-1">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Mail size={14} />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building2 size={14} />
                  <span>{user.company.name}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{allPosts.length}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{localPosts.filter(p => p.userId === userId).length}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Local Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{posts.length}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">API Posts</p>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Add Post Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <AddPostForm userId={userId} />
      </motion.div>
      
      {/* Posts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MessageSquare size={20} />
            All Posts
          </h2>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-400">
            {allPosts.length} posts
          </span>
        </div>
        
        {allPosts.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
            <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No posts yet. Create your first post above!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {allPosts.map((post, idx) => (
              <PostCard key={`${post.id}-${idx}`} post={post} index={idx} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}