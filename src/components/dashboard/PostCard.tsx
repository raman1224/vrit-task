'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Calendar, User } from 'lucide-react';
import { Post, LocalPost } from '@/types';

interface PostCardProps {
  post: Post | LocalPost;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  const isLocal = 'createdAt' in post;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-1">
            {post.title}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
            {post.body}
          </p>
          
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            {isLocal && (
              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">
                Local Draft
              </span>
            )}
            <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500">
              <Calendar size={12} />
              <span>Post #{post.id}</span>
            </div>
            {isLocal && (
              <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500">
                <User size={12} />
                <span>Created: {new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}