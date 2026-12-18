import { Book } from '../core/books';
import { Observable } from 'rxjs';

export interface ICatalogRepository {
  Search(searchTerm: string): Observable<Book[]>;
}
