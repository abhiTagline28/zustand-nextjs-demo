'use client';

import { useItemStore, Item } from '@/store/useItemStore';

interface ItemListProps {
  onEdit: (item: Item) => void;
}

export default function ItemList({ onEdit }: ItemListProps) {
  const { items, deleteItem } = useItemStore();

  if (items.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <p className="text-gray-500 text-lg">No items yet. Add your first item above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Items ({items.length})</h2>
      <div className="grid gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-3">{item.description}</p>
                <p className="text-sm text-gray-400">
                  Created: {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => onEdit(item)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

