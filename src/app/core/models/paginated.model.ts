
/**
 * Paginated model interface for handling paginated responses.
 * @template T - The type of the content in the paginated response.
 *
 * (number) -> The page number (0-based index).
 *
 * (totalElements) -> The total number of elements across all pages.
 *
 * (totalPages) -> The total number of pages available.
 *
 * (content) -> An array of items of type T representing the content of the current page
 */

export interface Paginated<T> {
  content: T[];
  number: number;
  totalElements: number;
  totalPages: number;
}
