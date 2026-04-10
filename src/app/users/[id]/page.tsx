'use client';

import { useEffect, useState, lazy, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import { api } from '@/lib/api';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import ErrorMessage from '@/components/common/ErrorMessage';
import PostCard from '@/components/dashboard/PostCard';

// Lazy load the form component
const AddPostForm = lazy(() => import('@/components/dashboard/AddPostForm'));

const POSTS_PER_PAGE = 5;

export default function UserPostsPage() {
  const params = useParams();
  const router = useRouter();
  const userId = Number(params.id);
  
  const { 
    posts, 
    setPosts, 
    localPosts, 
    loadLocalPosts,
    apiIsLoading, 
    setLoading, 
    apiError, 
    setError 
  } = useUserStore();
  
  const [currentPage, setCurrentPage] = useState(1);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  
  // Load user info and posts
  useEffect(() => {
    loadUserInfo();
    loadPosts();
    loadLocalPosts();
  }, [userId]);
  
  const loadUserInfo = async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      if (response.ok) {
        const user = await response.json();
        setCurrentUser({ name: user.name, email: user.email });
      }
    } catch (err) {
      console.error('Failed to load user info');
    }
  };
  
  const loadPosts = async () => {
    setLoading(true);
    try {
      const data = await api.getUserPosts(userId);
      setPosts(data);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load posts';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  // Combine API posts with local posts
  const allPosts = [...localPosts.filter(p => p.userId === userId), ...posts];
  
  // Pagination
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = allPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  if (apiIsLoading) {
    return <LoadingSpinner message="Loading posts..." />;
  }
  
  if (apiError) {
    return <ErrorMessage message={apiError} onRetry={loadPosts} />;
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-6 text-gray-600 hover:text-blue-600 transition flex items-center gap-2"
      >
        ← Back to Users
      </button>
      
      {/* User Info */}
      {currentUser && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white">
          <h1 className="text-2xl font-bold">{currentUser.name}'s Posts</h1>
          <p className="mt-1 opacity-90">{currentUser.email}</p>
          <p className="mt-2 text-sm opacity-75">
            Total: {allPosts.length} {allPosts.length === 1 ? 'post' : 'posts'}
          </p>
        </div>
      )}
      
      {/* Add Post Form - Lazy loaded */}
      <Suspense fallback={<div className="h-64 bg-gray-100 rounded-xl animate-pulse" />}>
        <AddPostForm userId={userId} />
      </Suspense>
      
      {/* Posts List */}
      <div className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">All Posts</h2>
        
        {paginatedPosts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No posts yet. Create your first post above!</p>
          </div>
        ) : (
          <>
            {paginatedPosts.map((post, index) => (
              <PostCard key={`${post.id}-${index}`} post={post} index={index} />
            ))}
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Previous
                </button>
                
                <span className="px-4 py-2 text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}