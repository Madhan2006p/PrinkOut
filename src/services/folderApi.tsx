const BASE_URL = process.env.EXPO_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:8000';

export interface FolderItem {
  id: string;
  title: string;
  date: string;
}

export const fetchFolders = async (): Promise<FolderItem[]> => {
  const res = await fetch(`${BASE_URL}/folders`);
  if (!res.ok) throw new Error('Failed to fetch folders');
  return res.json();
};

export const createFolder = async (title: string): Promise<FolderItem> => {
  const res = await fetch(`${BASE_URL}/folders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error('Failed to create folder');
  return res.json();
};

export const renameFolder = async ({ id, title }: { id: string; title: string }) => {
  const res = await fetch(`${BASE_URL}/folders/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error('Failed to rename folder');
  return res.json();
};

export const deleteFolder = async (id: string) => {
  const res = await fetch(`${BASE_URL}/folders/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete folder');
  return true;
}; 