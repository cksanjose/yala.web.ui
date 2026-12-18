/** Matches yala.api's BookDto. */
export interface Book {
  id: string;
  coverId: number | null;
  title: string;
  isbn: string;
  publicationYear: number | null;
  coverUrl: string | null;
  genre: string | null;
  price: number;
  stock: number;
  authorId: number;
  authorName: string | null;
}

/** Body of yala.api's CreateBook call (POST /api/library/book/{id}). */
export interface NewBook {
  title: string
  coverId: number | null;
  isbn: string;
  publicationYear: number;
  coverUrl: string | null;
  genreId: number;
  price: number;
  stock: number;
  authorName: string;
}
