'use client';

import { useState } from 'react';
import Link from 'next/link';
import ItemForm from '@/components/ItemForm';
import ItemList from '@/components/ItemList';
import { Item } from '@/store/useItemStore';

export default function Home() {
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <Link
              href="/posts"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              View Async CRUD Example
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            CRUD Operations with Zustand
          </h1>
          <p className="text-gray-600">
            Manage your items with Create, Read, Update, and Delete operations (Local State)
          </p>
        </header>

        <div className="space-y-8">
          <ItemForm editingItem={editingItem} onCancel={handleCancelEdit} />
          <ItemList onEdit={handleEdit} />
        </div>
      </div>
    </div>
  );
}
