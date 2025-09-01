import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'inventory-theme';
  private readonly defaultTheme: Theme = 'light';
  
  private themeSubject = new BehaviorSubject<Theme>(this.defaultTheme);
  public theme$ = this.themeSubject.asObservable();
  
  public currentTheme = signal<Theme>(this.defaultTheme);

  constructor() {
    this.initializeTheme();
  }

  private initializeTheme(): void {
    const savedTheme = localStorage.getItem(this.THEME_KEY) as Theme;
    const theme = savedTheme && this.isValidTheme(savedTheme) ? savedTheme : this.defaultTheme;
    this.setTheme(theme);
  }

  private isValidTheme(theme: string): theme is Theme {
    return theme === 'light' || theme === 'dark';
  }

  public setTheme(theme: Theme): void {
    this.themeSubject.next(theme);
    this.currentTheme.set(theme);
    localStorage.setItem(this.THEME_KEY, theme);
    
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  public toggleTheme(): void {
    const newTheme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  public getCurrentTheme(): Theme {
    return this.currentTheme();
  }
}








