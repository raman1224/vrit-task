'use client';

import { useState } from 'react';
import { useUserStore } from '@/store/userStore';
import { postSchema, PostFormData } from '@/lib/validation';
import { PlusCircle, AlertCircle } from 'lucide-react';
import { ZodError } from 'zod';

interface AddPostFormProps {
  userId: number;
}

export default function AddPostForm({ userId }: AddPostFormProps) {
  const { addLocalPost } = useUserStore();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const validateField = (field: keyof PostFormData, value: string) => {
    try {
      if (field === 'title') {
        postSchema.shape.title.parse(value);
        setErrors(prev => ({ ...prev, title: undefined }));
      }
      if (field === 'body') {
        postSchema.shape.body.parse(value);
        setErrors(prev => ({ ...prev, body: undefined }));
      }
    } catch (err) {
      if (err instanceof ZodError) {
        setErrors(prev => ({ ...prev, [field]: err.issues[0].message }));
      }
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate all fields
      postSchema.parse({ title, body });
      
      setIsSubmitting(true);
      
      // Save to localStorage via store
      addLocalPost({
        id: Date.now().toString(),
        userId,
        title,
        body,
        createdAt: new Date().toISOString(),
      });
      
      // Reset form
      setTitle('');
      setBody('');
      setErrors({});
      setSuccess(true);
      
      setTimeout(() => {
        setSuccess(false);
        setIsSubmitting(false);
      }, 2000);
      
    } catch (err) {
      if (err instanceof ZodError) {
        const newErrors: { title?: string; body?: string } = {};
        err.issues.forEach(error => {
          if (error.path[0] === 'title') newErrors.title = error.message;
          if (error.path[0] === 'body') newErrors.body = error.message;
        });
        setErrors(newErrors);
      }
      setIsSubmitting(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <PlusCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Create New Post</h3>
      </div>
      
      {/* Title Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            validateField('title', e.target.value);
          }}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
            errors.title ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="What's the title of your post?"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle size={14} /> {errors.title}
          </p>
        )}
      </div>
      
      {/* Body Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Content *
        </label>
        <textarea
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            validateField('body', e.target.value);
          }}
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${
            errors.body ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
          placeholder="Write your post content here..."
        />
        {errors.body && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle size={14} /> {errors.body}
          </p>
        )}
      </div>
      
      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || !!errors.title || !!errors.body || !title || !body}
        className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Creating...' : success ? '✓ Created!' : 'Create Post'}
      </button>
      
      {success && (
        <p className="mt-2 text-sm text-green-600 dark:text-green-400 text-center">
          Post created successfully! (Saved locally)
        </p>
      )}
    </form>
  );
}