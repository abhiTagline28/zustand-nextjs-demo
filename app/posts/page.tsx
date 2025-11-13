'use client';

import { useState } from 'react';
import PostForm from '@/components/PostForm';
import PostList from '@/components/PostList';
import { Post } from '@/store/usePostStore';
import Link from 'next/link';

export default function PostsPage() {
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Async CRUD with Zustand & JSONPlaceholder
              </h1>
              <p className="text-gray-600">
                Manage posts with async operations using Axios and JSONPlaceholder API
              </p>
            </div>
            <Link
              href="/"
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
            >
              Local CRUD
            </Link>
          </div>
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> JSONPlaceholder is a fake REST API. Changes are simulated and
              won't persist. The API returns mock data for testing purposes.
            </p>
          </div>
        </header>

        <div className="space-y-8">
          <PostForm editingPost={editingPost} onCancel={handleCancelEdit} />
          <PostList onEdit={handleEdit} />
        </div>
      </div>
    </div>
  );
}

