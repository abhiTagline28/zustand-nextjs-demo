import { create } from 'zustand';

export interface Item {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

interface ItemStore {
  items: Item[];
  addItem: (name: string, description: string) => void;
  updateItem: (id: string, name: string, description: string) => void;
  deleteItem: (id: string) => void;
  getItem: (id: string) => Item | undefined;
}

export const useItemStore = create<ItemStore>((set, get) => ({
  items: [],
  addItem: (name: string, description: string) =>
    set((state) => ({
      items: [
        ...state.items,
        {
          id: crypto.randomUUID(),
          name,
          description,
          createdAt: new Date(),
        },
      ],
    })),
  updateItem: (id: string, name: string, description: string) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, name, description } : item
      ),
    })),
  deleteItem: (id: string) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
  getItem: (id: string) => {
    const state = get();
    return state.items.find((item) => item.id === id);
  },
}));

