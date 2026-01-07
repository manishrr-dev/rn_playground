import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'rn-playground-storage',
});

// Helper functions for easy usage
export const StorageService = {
  // String
  setString: (key: string, value: string) => storage.set(key, value),
  getString: (key: string) => storage.getString(key),

  // Object/Array (JSON)
  setObject: <T>(key: string, value: T) =>
    storage.set(key, JSON.stringify(value)),
  getObject: <T>(key: string): T | null => {
    const value = storage.getString(key);
    return value ? JSON.parse(value) : null;
  },

  // Delete & Clear
  delete: (key: string) => storage.remove(key),
  clearAll: () => storage.clearAll(),

  // Check if key exists
  contains: (key: string) => storage.contains(key),

  // Get all keys
  getAllKeys: () => storage.getAllKeys(),
};
