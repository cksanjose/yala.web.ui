import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/** Shape of public/appsettings.json. Add new settings here and in the JSON file. */
export interface AppSettingsModel {
  /** Base URL of yala.api, e.g. https://localhost:7025/ */
  apiBaseUrl: string;
}

/**
 * Runtime settings loaded from /appsettings.json before the app starts.
 * Because the file is served as a static asset, it can be changed per
 * environment after the build without recompiling the app.
 */
@Injectable({ providedIn: 'root' })
export class AppSettings {
  private readonly http = inject(HttpClient);
  private readonly settings = signal<AppSettingsModel | null>(null);

  async load(): Promise<void> {
    const loaded = await firstValueFrom(this.http.get<AppSettingsModel>('/appsettings.json'));
    this.settings.set(loaded);
  }

  get apiBaseUrl(): string {
    const s = this.settings();
    if (!s) throw new Error('App settings not loaded yet.');
    return s.apiBaseUrl.replace(/\/+$/, '');
  }

  /** Builds a full yala.api URL from a relative path, e.g. api('books'). */
  api(path: string): string {
    return `${this.apiBaseUrl}/${path.replace(/^\/+/, '')}`;
  }
}
