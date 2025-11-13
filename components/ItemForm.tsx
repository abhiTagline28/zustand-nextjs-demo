'use client';

import { useState, useEffect } from 'react';
import { useItemStore, Item } from '@/store/useItemStore';

interface ItemFormProps {
  editingItem?: Item | null;
  onCancel?: () => void;
}

export default function ItemForm({ editingItem, onCancel }: ItemFormProps) {
  const { addItem, updateItem } = useItemStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setDescription(editingItem.description);
    } else {
      setName('');
      setDescription('');
    }
  }, [editingItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      return;
    }

    if (editingItem) {
      updateItem(editingItem.id, name.trim(), description.trim());
    } else {
      addItem(name.trim(), description.trim());
    }

    setName('');
    setDescription('');
    onCancel?.();
  };

  const handleCancel = () => {
    setName('');
    setDescription('');
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        {editingItem ? 'Edit Item' : 'Add New Item'}
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter item name"
            required
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter item description"
            rows={4}
            required
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            {editingItem ? 'Update' : 'Add'} Item
          </button>
          {editingItem && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

