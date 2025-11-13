# Zustand Complete Guide

## Table of Contents
1. [What is Zustand?](#what-is-zustand)
2. [Why Use Zustand?](#why-use-zustand)
3. [Key Concepts](#key-concepts)
4. [Installation](#installation)
5. [Basic Usage](#basic-usage)
6. [Project Implementation](#project-implementation)
7. [Async Operations with Axios & JSONPlaceholder](#async-operations-with-axios--jsonplaceholder)
8. [Advanced Features](#advanced-features)
9. [Best Practices](#best-practices)

---

## What is Zustand?

**Zustand** (German for "state") is a small, fast, and scalable state management solution for React applications. It was created by Jotai and React Spring author, Paul Henschel.

### Key Characteristics:
- **Lightweight**: ~1KB minified and gzipped
- **Unopinionated**: No boilerplate code required
- **TypeScript Support**: Built with TypeScript in mind
- **No Provider Needed**: Unlike Redux or Context API, you don't need to wrap your app
- **Simple API**: Easy to learn and use
- **Performance**: Only re-renders components that use the changed state

---

## Why Use Zustand?

### Comparison with Other State Management Solutions:

| Feature | Zustand | Redux | Context API | MobX |
|---------|---------|-------|-------------|------|
| Bundle Size | ~1KB | ~10KB+ | Built-in | ~15KB |
| Boilerplate | Minimal | High | Medium | Low |
| Learning Curve | Easy | Steep | Easy | Medium |
| DevTools | Yes | Excellent | Limited | Yes |
| TypeScript | Excellent | Good | Good | Excellent |
| Provider Required | No | Yes | Yes | No |

### When to Use Zustand:
- ✅ Small to medium-sized applications
- ✅ When you want simplicity without sacrificing power
- ✅ When you need global state management
- ✅ When you want TypeScript support out of the box
- ✅ When performance matters (minimal re-renders)

---

## Key Concepts

### 1. **Store**
A store is a single source of truth that holds your application state and actions.

### 2. **Actions**
Functions that modify the state. In Zustand, actions are part of the store itself.

### 3. **Selectors**
Functions that extract specific pieces of state. Zustand automatically handles subscriptions.

### 4. **set() Function**
Used to update the state. It can accept:
- An object (shallow merge)
- A function that receives the current state

### 5. **get() Function**
Used to access the current state without subscribing to changes.

---

## Installation

```bash
npm install zustand
# or
yarn add zustand
# or
pnpm add zustand
```

---

## Basic Usage

### Creating a Simple Store

```typescript
import { create } from 'zustand';

interface CounterStore {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

### Using the Store in Components

```typescript
function Counter() {
  const { count, increment, decrement, reset } = useCounterStore();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### Selective Subscriptions

You can subscribe to only specific parts of the state:

```typescript
// Only re-render when count changes
const count = useCounterStore((state) => state.count);

// Only re-render when increment function changes (rarely needed)
const increment = useCounterStore((state) => state.increment);
```

---

## Project Implementation

This project demonstrates a complete CRUD (Create, Read, Update, Delete) application using Zustand for state management.

### Store Structure

The store is defined in `store/useItemStore.ts`:

```1:46:store/useItemStore.ts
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
```

### Code Explanation

#### 1. **Interface Definitions**

```typescript
export interface Item {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}
```
- Defines the shape of an item in our application
- Exported so components can use it for type safety

```typescript
interface ItemStore {
  items: Item[];
  addItem: (name: string, description: string) => void;
  updateItem: (id: string, name: string, description: string) => void;
  deleteItem: (id: string) => void;
  getItem: (id: string) => Item | undefined;
}
```
- Defines the store structure: state (`items`) and actions (CRUD operations)

#### 2. **Store Creation**

```typescript
export const useItemStore = create<ItemStore>((set, get) => ({
  // ...
}));
```

- `create()`: Zustand's function to create a store
- `set`: Function to update state
- `get`: Function to read current state without subscribing
- The function returns an object with initial state and actions

#### 3. **Initial State**

```typescript
items: [],
```
- Initializes the items array as empty

#### 4. **Create Operation - addItem**

```typescript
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
```

**How it works:**
- Takes `name` and `description` as parameters
- Uses `set()` with a function that receives current `state`
- Spreads existing items (`...state.items`)
- Adds a new item with:
  - Unique ID using `crypto.randomUUID()`
  - Provided name and description
  - Current timestamp
- Returns a new state object (immutability)

#### 5. **Update Operation - updateItem**

```typescript
updateItem: (id: string, name: string, description: string) =>
  set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? { ...item, name, description } : item
    ),
  })),
```

**How it works:**
- Takes `id`, `name`, and `description` as parameters
- Uses `map()` to iterate through items
- If item ID matches, creates a new object with updated properties
- Otherwise, returns the item unchanged
- Maintains immutability by creating new objects

#### 6. **Delete Operation - deleteItem**

```typescript
deleteItem: (id: string) =>
  set((state) => ({
    items: state.items.filter((item) => item.id !== id),
  })),
```

**How it works:**
- Takes `id` as parameter
- Uses `filter()` to create a new array
- Excludes the item with matching ID
- Returns all other items

#### 7. **Read Operation - getItem**

```typescript
getItem: (id: string) => {
  const state = get();
  return state.items.find((item) => item.id === id);
},
```

**How it works:**
- Uses `get()` instead of `set()` because it doesn't modify state
- `get()` doesn't trigger re-renders (useful for actions that only read)
- Uses `find()` to locate item by ID
- Returns `Item | undefined` (undefined if not found)

### Component Usage

#### ItemForm Component

```12:12:components/ItemForm.tsx
  const { addItem, updateItem } = useItemStore();
```

**Key Points:**
- Destructures only the actions needed (`addItem`, `updateItem`)
- Component only re-renders when these specific functions change (which is rare)
- Uses local state (`useState`) for form inputs
- Calls store actions when form is submitted

```32:36:components/ItemForm.tsx
    if (editingItem) {
      updateItem(editingItem.id, name.trim(), description.trim());
    } else {
      addItem(name.trim(), description.trim());
    }
```

- Conditionally calls `updateItem` or `addItem` based on edit mode
- Trims input to remove whitespace

#### ItemList Component

```10:10:components/ItemList.tsx
  const { items, deleteItem } = useItemStore();
```

**Key Points:**
- Subscribes to `items` array and `deleteItem` action
- Component re-renders automatically when `items` changes
- No need for `useEffect` or manual subscriptions

```45:45:components/ItemList.tsx
                  onClick={() => deleteItem(item.id)}
```

- Directly calls `deleteItem` action from store
- Zustand handles state update and re-renders

### Main Page Integration

```typescript
// app/page.tsx
'use client';

import { useState } from 'react';
import ItemForm from '@/components/ItemForm';
import ItemList from '@/components/ItemList';
import { Item } from '@/store/useItemStore';

export default function Home() {
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  // ...
}
```

**Architecture:**
- Main page manages local UI state (which item is being edited)
- Components handle their own form state
- Zustand store manages global application state (items list)
- Clean separation of concerns

---

## Async Operations with Axios & JSONPlaceholder

This project includes a complete example of managing async operations with Zustand, using Axios for HTTP requests and JSONPlaceholder as a fake REST API.

### Overview

The async example demonstrates:
- ✅ Fetching data from an API
- ✅ Creating new resources
- ✅ Updating existing resources
- ✅ Deleting resources
- ✅ Loading states management
- ✅ Error handling
- ✅ TypeScript integration

**Location:** Visit `/posts` route to see the async CRUD example in action.

### Store Implementation

The async store is defined in `store/usePostStore.ts`:

```1:46:store/usePostStore.ts
import { create } from 'zustand';
import axios from 'axios';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostStore {
  posts: Post[];
  loading: boolean;
  error: string | null;
  // Actions
  fetchPosts: () => Promise<void>;
  fetchPost: (id: number) => Promise<Post | null>;
  createPost: (title: string, body: string, userId: number) => Promise<void>;
  updatePost: (id: number, title: string, body: string) => Promise<void>;
  deletePost: (id: number) => Promise<void>;
  clearError: () => void;
}

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const usePostStore = create<PostStore>((set, get) => ({
  posts: [],
  loading: false,
  error: null,

  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get<Post[]>(`${API_BASE_URL}/posts`);
      set({ posts: response.data, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch posts';
      set({ error: errorMessage, loading: false });
    }
  },

  fetchPost: async (id: number) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get<Post>(`${API_BASE_URL}/posts/${id}`);
      set({ loading: false });
      return response.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch post';
      set({ error: errorMessage, loading: false });
      return null;
    }
  },

  createPost: async (title: string, body: string, userId: number) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post<Post>(`${API_BASE_URL}/posts`, {
        title,
        body,
        userId,
      });
      // JSONPlaceholder returns the created post with a new ID
      set((state) => ({
        posts: [response.data, ...state.posts],
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create post';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  updatePost: async (id: number, title: string, body: string) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.put<Post>(`${API_BASE_URL}/posts/${id}`, {
        id,
        title,
        body,
        userId: 1, // JSONPlaceholder requires userId
      });
      set((state) => ({
        posts: state.posts.map((post) =>
          post.id === id ? response.data : post
        ),
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to update post';
      set({ error: errorMessage, loading: false });
      throw error;
    }
  },

  deletePost: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_BASE_URL}/posts/${id}`);
      set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete post';
      set({ error: errorMessage, loading: false });
    }
  },

  clearError: () => set({ error: null }),
}));
```

### Key Concepts for Async Operations

#### 1. **Loading State Management**

```typescript
loading: boolean;
```

- Tracks when async operations are in progress
- Used to show loading indicators in UI
- Prevents duplicate requests

#### 2. **Error Handling**

```typescript
error: string | null;
clearError: () => void;
```

- Stores error messages from failed API calls
- Provides a way to clear errors
- Always reset error state before new operations

#### 3. **Async Actions Pattern**

```typescript
fetchPosts: async () => {
  set({ loading: true, error: null });
  try {
    // API call
    const response = await axios.get<Post[]>(`${API_BASE_URL}/posts`);
    set({ posts: response.data, loading: false });
  } catch (error) {
    // Error handling
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch posts';
    set({ error: errorMessage, loading: false });
  }
}
```

**Pattern:**
1. Set loading to `true` and clear errors
2. Wrap API call in try-catch
3. On success: update state and set loading to `false`
4. On error: set error message and set loading to `false`

#### 4. **Type-Safe API Calls**

```typescript
const response = await axios.get<Post[]>(`${API_BASE_URL}/posts`);
```

- Axios supports TypeScript generics
- Response type is inferred automatically
- Provides autocomplete and type checking

#### 5. **Optimistic Updates**

```typescript
createPost: async (title: string, body: string, userId: number) => {
  // ... API call ...
  set((state) => ({
    posts: [response.data, ...state.posts], // Add to beginning
    loading: false,
  }));
}
```

- Update UI immediately with API response
- Add new items to the beginning of the array for better UX

#### 6. **Immutable Updates**

```typescript
updatePost: async (id: number, title: string, body: string) => {
  // ... API call ...
  set((state) => ({
    posts: state.posts.map((post) =>
      post.id === id ? response.data : post
    ),
    loading: false,
  }));
}
```

- Use `map()` to create a new array
- Replace only the updated item
- Maintain immutability

### Component Usage

#### PostList Component

```10:10:components/PostList.tsx
  const { posts, loading, error, fetchPosts, deletePost, clearError } = usePostStore();
```

**Key Points:**
- Subscribes to multiple store values
- Automatically re-renders when `posts`, `loading`, or `error` changes
- Uses `useEffect` to fetch posts on mount

```typescript
useEffect(() => {
  fetchPosts();
}, [fetchPosts]);
```

- Fetches posts when component mounts
- `fetchPosts` is stable (doesn't change), so effect runs once

#### PostForm Component

```12:12:components/PostForm.tsx
  const { createPost, updatePost, loading } = usePostStore();
```

**Key Points:**
- Only subscribes to actions and loading state
- Handles form submission with async operations
- Shows loading state during submission

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  try {
    if (editingPost) {
      await updatePost(editingPost.id, title.trim(), body.trim());
    } else {
      await createPost(title.trim(), body.trim(), userId);
    }
    // Reset form on success
    setTitle('');
    setBody('');
    onCancel?.();
  } catch (error) {
    console.error('Error submitting post:', error);
  } finally {
    setSubmitting(false);
  }
};
```

### Error Handling Best Practices

#### 1. **User-Friendly Error Messages**

```typescript
const errorMessage = error instanceof Error 
  ? error.message 
  : 'Failed to fetch posts';
```

- Check if error is an Error instance
- Provide fallback message
- Store in state for UI display

#### 2. **Error Display in UI**

```typescript
if (error) {
  return (
    <div className="bg-red-50 border border-red-200 p-6 rounded-lg">
      <h3 className="text-lg font-semibold text-red-800 mb-2">Error</h3>
      <p className="text-red-600">{error}</p>
      <button onClick={clearError}>Dismiss</button>
    </div>
  );
}
```

- Show errors prominently
- Provide way to dismiss errors
- Use appropriate styling

#### 3. **Loading States**

```typescript
if (loading && posts.length === 0) {
  return (
    <div>
      <div className="animate-spin">Loading...</div>
    </div>
  );
}
```

- Show loading indicator during initial fetch
- Disable buttons during operations
- Prevent duplicate submissions

### Comparison: Sync vs Async

| Feature | Sync (Local) | Async (API) |
|---------|-------------|-------------|
| **Store** | `useItemStore` | `usePostStore` |
| **State** | `items: Item[]` | `posts: Post[]`, `loading`, `error` |
| **Actions** | Immediate updates | Promise-based |
| **Error Handling** | Not needed | Try-catch required |
| **Loading States** | Not needed | Required for UX |
| **Data Source** | In-memory | External API |

### Async Patterns in Zustand

#### Pattern 1: Simple Fetch

```typescript
fetchData: async () => {
  set({ loading: true });
  const data = await fetch('/api/data').then(res => res.json());
  set({ data, loading: false });
}
```

#### Pattern 2: With Error Handling

```typescript
fetchData: async () => {
  set({ loading: true, error: null });
  try {
    const data = await axios.get('/api/data');
    set({ data: data.data, loading: false });
  } catch (error) {
    set({ error: error.message, loading: false });
  }
}
```

#### Pattern 3: With Return Value

```typescript
fetchItem: async (id: number) => {
  set({ loading: true });
  try {
    const response = await axios.get(`/api/items/${id}`);
    set({ loading: false });
    return response.data;
  } catch (error) {
    set({ loading: false });
    return null;
  }
}
```

#### Pattern 4: Optimistic Updates

```typescript
updateItem: async (id: number, data: ItemData) => {
  // Update immediately
  set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, ...data } : item
    )
  }));
  
  try {
    // Then sync with server
    await axios.put(`/api/items/${id}`, data);
  } catch (error) {
    // Revert on error
    set((state) => ({
      items: state.items.map(item => 
        item.id === id ? originalItem : item
      )
    }));
  }
}
```

### JSONPlaceholder API

**JSONPlaceholder** is a fake REST API for testing and prototyping.

**Base URL:** `https://jsonplaceholder.typicode.com`

**Endpoints Used:**
- `GET /posts` - Fetch all posts
- `GET /posts/:id` - Fetch single post
- `POST /posts` - Create new post
- `PUT /posts/:id` - Update post
- `DELETE /posts/:id` - Delete post

**Important Notes:**
- Changes are simulated (won't persist)
- Returns mock data
- Perfect for learning and testing
- No authentication required

### Testing Async Operations

```typescript
// In a component
const { fetchPosts, posts, loading } = usePostStore();

useEffect(() => {
  fetchPosts();
}, []);

// Loading state
if (loading) return <div>Loading...</div>;

// Error state
const { error } = usePostStore();
if (error) return <div>Error: {error}</div>;

// Success state
return <div>{posts.map(post => <PostCard key={post.id} post={post} />)}</div>;
```

---

## Advanced Features

### 1. **Middleware**

Zustand supports middleware for additional functionality:

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

const useStore = create(
  devtools(
    persist(
      (set) => ({
        count: 0,
        increment: () => set((state) => ({ count: state.count + 1 })),
      }),
      { name: 'count-storage' }
    )
  )
);
```

- **devtools**: Enables Redux DevTools integration
- **persist**: Saves state to localStorage/sessionStorage

### 2. **Selective Subscriptions**

Prevent unnecessary re-renders:

```typescript
// Only subscribe to count
const count = useStore((state) => state.count);

// Subscribe to multiple values
const { count, name } = useStore((state) => ({
  count: state.count,
  name: state.name,
}));
```

### 3. **Shallow Comparison**

For object/array subscriptions:

```typescript
import { shallow } from 'zustand/shallow';

const { count, name } = useStore(
  (state) => ({ count: state.count, name: state.name }),
  shallow
);
```

### 4. **Async Actions**

```typescript
const useStore = create((set) => ({
  data: null,
  loading: false,
  fetchData: async () => {
    set({ loading: true });
    const data = await fetch('/api/data').then(res => res.json());
    set({ data, loading: false });
  },
}));
```

### 5. **Computed Values**

```typescript
const useStore = create((set, get) => ({
  items: [],
  get totalItems() {
    return get().items.length;
  },
}));
```

---

## Best Practices

### 1. **Type Safety**
Always define TypeScript interfaces for your store:

```typescript
interface Store {
  // state
  items: Item[];
  // actions
  addItem: (item: Item) => void;
}
```

### 2. **Immutability**
Always return new objects/arrays in `set()`:

```typescript
// ✅ Good
set((state) => ({ items: [...state.items, newItem] }));

// ❌ Bad
set((state) => {
  state.items.push(newItem);
  return state;
});
```

### 3. **Selective Subscriptions**
Only subscribe to what you need:

```typescript
// ✅ Good - only re-renders when items change
const items = useStore((state) => state.items);

// ❌ Less optimal - re-renders on any state change
const store = useStore();
```

### 4. **Action Naming**
Use clear, descriptive names for actions:

```typescript
// ✅ Good
addItem, updateItem, deleteItem

// ❌ Bad
add, update, del
```

### 5. **Store Organization**
Keep related state and actions together:

```typescript
// ✅ Good - related functionality grouped
interface UserStore {
  user: User | null;
  login: (credentials: Credentials) => void;
  logout: () => void;
}
```

### 6. **Separation of Concerns**
- Store: Global state and business logic
- Components: UI and local state
- Don't put UI logic in the store

### 7. **Error Handling**

```typescript
const useStore = create((set) => ({
  error: null,
  fetchData: async () => {
    try {
      const data = await fetchData();
      set({ data, error: null });
    } catch (error) {
      set({ error: error.message });
    }
  },
}));
```

---

## Project File Structure

```
zustand-demo/
├── app/
│   ├── page.tsx           # Main page with local CRUD interface
│   ├── posts/
│   │   └── page.tsx       # Async CRUD page with JSONPlaceholder
│   ├── layout.tsx         # Root layout
│   └── globals.css         # Global styles
├── components/
│   ├── ItemForm.tsx       # Form component for local CRUD (Create/Update)
│   ├── ItemList.tsx       # List component for local CRUD (Read/Delete)
│   ├── PostForm.tsx       # Form component for async CRUD (Create/Update)
│   └── PostList.tsx       # List component for async CRUD (Read/Delete)
├── store/
│   ├── useItemStore.ts    # Zustand store with local CRUD operations
│   └── usePostStore.ts    # Zustand store with async CRUD operations
└── ZUSTAND_GUIDE.md       # This documentation
```

---

## Summary

Zustand provides a simple yet powerful way to manage state in React applications. This project demonstrates two complete CRUD implementations:

### 1. **Local State Management** (`/` route)
- **Create**: Adding new items to the store
- **Read**: Displaying items from the store
- **Update**: Modifying existing items
- **Delete**: Removing items from the store
- Uses in-memory state (no API calls)

### 2. **Async State Management** (`/posts` route)
- **Create**: Creating posts via API
- **Read**: Fetching posts from JSONPlaceholder API
- **Update**: Updating posts via API
- **Delete**: Deleting posts via API
- Includes loading states and error handling
- Uses Axios for HTTP requests

### Key Features:
- ✅ Type safety with TypeScript
- ✅ Automatic re-renders when state changes
- ✅ Minimal boilerplate code
- ✅ Excellent performance
- ✅ Easy to test and maintain
- ✅ Async operation handling
- ✅ Error and loading state management

---

## Resources

- [Zustand Official Documentation](https://zustand-demo.pmnd.rs/)
- [Zustand GitHub Repository](https://github.com/pmndrs/zustand)
- [Zustand TypeScript Guide](https://github.com/pmndrs/zustand#typescript)

---

## Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit the following routes to see the CRUD applications in action:
- `http://localhost:3000` - Local state CRUD example
- `http://localhost:3000/posts` - Async CRUD example with JSONPlaceholder API

