import { Book, NewBook } from '../core/books';
import { Observable } from 'rxjs';

export interface IBookRepository {
  GetBook(id: string): Observable<Book>;
  CreateBook(id: string, book: NewBook): Observable<Book>;
}
