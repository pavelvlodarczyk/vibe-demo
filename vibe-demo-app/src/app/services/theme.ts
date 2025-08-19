import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'vibe-demo-theme';
  private readonly DEFAULT_THEME: ThemeMode = 'light';

  // Signal for reactive theme changes
  public currentTheme = signal<ThemeMode>(this.getStoredTheme());

  constructor() {
    this.initializeTheme();
  }

  /**
   * Initialize theme on app startup
   */
  private initializeTheme(): void {
    const theme = this.getStoredTheme();
    this.applyTheme(theme);
  }

  /**
   * Get stored theme from localStorage or return default
   */
  private getStoredTheme(): ThemeMode {
    try {
      const stored = localStorage.getItem(this.THEME_KEY);
      return (stored as ThemeMode) || this.DEFAULT_THEME;
    } catch {
      return this.DEFAULT_THEME;
    }
  }

  /**
   * Store theme in localStorage
   */
  private storeTheme(theme: ThemeMode): void {
    try {
      localStorage.setItem(this.THEME_KEY, theme);
    } catch (error) {
      console.warn('Failed to store theme preference:', error);
    }
  }

  /**
   * Apply theme to document and update signal
   */
  private applyTheme(theme: ThemeMode): void {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    
    // Remove existing theme classes from both html and body
    htmlElement.classList.remove('light-theme', 'dark-theme');
    bodyElement.classList.remove('light-theme', 'dark-theme');
    
    // Add new theme class to both html and body for better inheritance
    htmlElement.classList.add(`${theme}-theme`);
    bodyElement.classList.add(`${theme}-theme`);
    
    // Update signal
    this.currentTheme.set(theme);
    
    // Store preference
    this.storeTheme(theme);
  }

  /**
   * Toggle between light and dark themes
   */
  public toggleTheme(): void {
    const newTheme: ThemeMode = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  /**
   * Set specific theme
   */
  public setTheme(theme: ThemeMode): void {
    this.applyTheme(theme);
  }

  /**
   * Get current theme
   */
  public getTheme(): ThemeMode {
    return this.currentTheme();
  }

  /**
   * Check if current theme is dark
   */
  public isDarkMode(): boolean {
    return this.currentTheme() === 'dark';
  }

  /**
   * Check if current theme is light
   */
  public isLightMode(): boolean {
    return this.currentTheme() === 'light';
  }
}
