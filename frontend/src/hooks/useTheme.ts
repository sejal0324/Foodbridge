import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'fb.theme';
const listeners = new Set<() => void>();

const isDark = () => document.documentElement.classList.contains('dark');

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setDarkTheme(dark: boolean): void {
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#121c17' : '#ffffff');
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    // Storage blocked: the choice lasts until the page is reloaded.
  }
  listeners.forEach((l) => l());
}

/** Current theme. Light unless the person switched to dark (public/theme-init.js applies the saved choice). */
export function useTheme(): { dark: boolean; toggle: () => void } {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  return { dark, toggle: () => setDarkTheme(!isDark()) };
}
