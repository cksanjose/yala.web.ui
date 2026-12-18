import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { Book } from '../../core/books';
import { BookRepository } from '../../repository/BookRepository';
import { GENRES } from '../../core/enumerations/genres';

@Component({
  selector: 'app-add-book',
  imports: [FormsModule, RouterLink, ButtonModule, CardModule, InputNumberModule, SelectModule],
  templateUrl: './add-book.html',
})
export class AddBook {
  private readonly bookRepository = inject(BookRepository);

  /** Book id from the URL (/books/add/:id), bound by withComponentInputBinding. */
  readonly id = input.required<string>();

  /**
   * The search result the user clicked, passed in router state. Search results
   * come from OpenLibrary and aren't saved yet, so the id alone can't be looked up.
   * It's empty if the page is opened directly or reloaded.
   */
  protected readonly book: Book | null = (history.state?.book as Book | undefined) ?? null;

  protected readonly genres = GENRES;
  protected genreId: number | null = null;
  protected price: number | null = null;
  protected stock: number | null = 1;

  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  protected readonly error = signal<string | null>(null);

  protected async save(): Promise<void> {
    const book = this.book;
    if (!book || this.genreId === null || this.price === null || this.stock === null) return;

    this.saving.set(true);
    this.error.set(null);
    try {
      await firstValueFrom(
        this.bookRepository.CreateBook(this.id(), {
          coverId: book.coverId,
          title: book.title,
          isbn: book.isbn,
          publicationYear: book.publicationYear ?? 0,
          coverUrl: book.coverUrl || null,
          authorName: book.authorName ?? '',
          genreId: this.genreId,
          price: this.price,
          stock: this.stock,
        }),
      );
      this.saved.set(true);
    } catch {
      this.error.set('Saving failed. Check that yala.api is running.');
    } finally {
      this.saving.set(false);
    }
  }
}
