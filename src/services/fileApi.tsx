const BASE_URL = process.env.EXPO_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:8000';

export interface FileItem {
  id: string;
  name: string;
  date: string;
  preview: string;
}

export const getFiles = async (folderId: string): Promise<FileItem[]> => {
  const res = await fetch(`${BASE_URL}/folders/${folderId}/files/`);
  if (!res.ok) throw new Error('Failed to fetch files');
  return res.json();
}; 

export const deleteFile = async (folderId: string, fileId: string) => {
  const BASE_URL = process.env.EXPO_PUBLIC_API_URL || process.env.API_URL || 'http://localhost:8000';
  const res = await fetch(`${BASE_URL}/folders/${folderId}/files/${fileId}/`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete file');
  return true;
};