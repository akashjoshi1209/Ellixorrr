'use client';

// Simple wrapper for content management - no external CMS dependency
// Content is managed via JSON files in /content and served via API routes

interface CMSProviderProps {
  children: React.ReactNode;
}

export function TinaCMSProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function useTinaCMS() {
  return null;
}

export function useVisualEditing() {
  return { isEditing: false, setIsEditing: () => {} };
}