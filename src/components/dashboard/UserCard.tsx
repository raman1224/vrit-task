'use client';

import { motion } from 'framer-motion';
import { User, Mail, Building2, Eye } from 'lucide-react';
import { User as UserType } from '@/types';

interface UserCardProps {
  user: UserType;
  onViewPosts: () => void;
  index: number;
}

export default function UserCard({ user, onViewPosts, index }: UserCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
    >
      <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-600" />
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
          {user.name}
        </h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Mail size={16} className="flex-shrink-0" />
            <span className="text-sm truncate">{user.email}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <Building2 size={16} className="flex-shrink-0" />
            <span className="text-sm truncate">{user.company.name}</span>
          </div>
        </div>
        
        <button
          onClick={onViewPosts}
          className="w-full mt-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 group"
        >
          <Eye size={16} />
          <span>View Posts</span>
        </button>
      </div>
    </motion.div>
  );
}