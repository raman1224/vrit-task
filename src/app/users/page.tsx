'use client';

import { useEffect, useState, useMemo, lazy, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import { api } from '@/lib/api';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import ErrorMessage from '@/components/common/ErrorMessage';
import SearchInput from '@/components/dashboard/SearchInput';
import UserCard from '@/components/dashboard/UserCard';

export default function UsersPage() {
  const router = useRouter();
  const { users, setUsers, apiIsLoading, setLoading, apiError, setError } = useUserStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Fetch users on mount
  useEffect(() => {
    loadUsers();
  }, []);
  
  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await api.getUsers();
      setUsers(data);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load users';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  
  // Filter users based on search
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    
    const query = searchQuery.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
    );
  }, [users, searchQuery]);
  
  if (apiIsLoading) {
    return <LoadingSpinner message="Loading users..." />;
  }
  
  if (apiError) {
    return <ErrorMessage message={apiError} onRetry={loadUsers} />;
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">User Directory</h1>
          <p className="text-gray-500 mt-1">
            {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'} found
          </p>
        </div>
        
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name or email..."
        />
      </div>
      
      {/* User Grid */}
      {filteredUsers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl">
          <p className="text-gray-500">No users match your search.</p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-2 text-blue-600 hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user, index) => (
            <UserCard
              key={user.id}
              user={user}
              onViewPosts={() => router.push(`/users/${user.id}`)}
              index={index}
            />
          ))}
        </div>
      )}
      
      {/* Lazy loaded form (not needed for this page but showing Suspense) */}
      <Suspense fallback={null}>
        {/* Form would go here if needed */}
      </Suspense>
    </div>
  );
}