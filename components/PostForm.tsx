'use client';

import { useState, useEffect } from 'react';
import { usePostStore, Post } from '@/store/usePostStore';

interface PostFormProps {
  editingPost?: Post | null;
  onCancel?: () => void;
}

export default function PostForm({ editingPost, onCancel }: PostFormProps) {
  const { createPost, updatePost, loading } = usePostStore();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
      setUserId(editingPost.userId);
    } else {
      setTitle('');
      setBody('');
      setUserId(1);
    }
  }, [editingPost]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      return;
    }

    setSubmitting(true);
    try {
      if (editingPost) {
        await updatePost(editingPost.id, title.trim(), body.trim());
      } else {
        await createPost(title.trim(), body.trim(), userId);
      }
      setTitle('');
      setBody('');
      setUserId(1);
      onCancel?.();
    } catch (error) {
      console.error('Error submitting post:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setBody('');
    setUserId(1);
    onCancel?.();
  };

  const isDisabled = loading || submitting;

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {editingPost ? 'Edit Post' : 'Create New Post'}
      </h2>
      <div className="space-y-4">
        {!editingPost && (
          <div>
            <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
              User ID
            </label>
            <input
              id="userId"
              type="number"
              value={userId}
              onChange={(e) => setUserId(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              required
            />
          </div>
        )}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter post title"
            required
            disabled={isDisabled}
          />
        </div>
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-1">
            Body
          </label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter post body"
            rows={6}
            required
            disabled={isDisabled}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isDisabled}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {submitting ? 'Submitting...' : editingPost ? 'Update' : 'Create'} Post
          </button>
          {editingPost && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={isDisabled}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

