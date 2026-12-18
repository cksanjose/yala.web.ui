import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../core/books';
import { ICatalogRepository } from './ICatalogRepository';
import { AppSettings } from '../core/app-settings';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CatalogRepository implements ICatalogRepository {
  private httpClient = inject(HttpClient);
  private appSettings = inject(AppSettings);

  Search(searchTerm: string): Observable<Book[]> {
    return this.httpClient.post<Book[]>(
      `${this.appSettings.apiBaseUrl}/api/library/search/${encodeURIComponent(searchTerm)}`,
      null,
    );
  }
}
