import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { AppSettings } from '../../core/app-settings';
import { Book } from '../../core/books';
import { CatalogRepository } from '../../repository/CatalogRepository';

@Component({
  selector: 'app-books',
  imports: [FormsModule, RouterLink, ButtonModule, CardModule, InputTextModule, TableModule],
  templateUrl: './books.html',
})
export class Books {
  protected readonly settings = inject(AppSettings);
  private readonly catalog = inject(CatalogRepository);

  protected readonly searchTerm = signal('');
  protected readonly books = signal<Book[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  protected async search(): Promise<void> {
    const term = this.searchTerm().trim();
    if (!term) return;

    this.loading.set(true);
    this.error.set(null);
    try {
      this.books.set(await firstValueFrom(this.catalog.Search(term)));
    } catch {
      this.books.set([]);
      this.error.set('Search failed. Check that yala.api is running.');
    } finally {
      this.loading.set(false);
    }
  }
}
