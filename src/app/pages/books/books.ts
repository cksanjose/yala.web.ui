import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { AppSettings } from '../../core/app-settings';

interface Book {
  title: string;
  author: string;
  year: number;
  status: 'Available' | 'Borrowed';
}

@Component({
  selector: 'app-books',
  imports: [
    FormsModule,
    ButtonModule,
    CardModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    TableModule,
    TagModule,
  ],
  templateUrl: './books.html',
})
export class Books {
  protected readonly settings = inject(AppSettings);
  protected readonly search = signal('');

  // Sample rows to prove the UI setup. Replace with data from yala.api once its endpoints are known.
  protected readonly books = signal<Book[]>([
    { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', year: 1969, status: 'Available' },
    { title: 'Beloved', author: 'Toni Morrison', year: 1987, status: 'Borrowed' },
    { title: 'Things Fall Apart', author: 'Chinua Achebe', year: 1958, status: 'Available' },
    { title: 'One Hundred Years of Solitude', author: 'Gabriel García Márquez', year: 1967, status: 'Available' },
    { title: 'Kindred', author: 'Octavia E. Butler', year: 1979, status: 'Borrowed' },
  ]);
}
