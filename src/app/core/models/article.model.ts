export interface Article {
  id?: number;
  title: string;
  description: string;
  content: string;
  imageURL?: string;
  categories: string[];
  author?: any;
  slug?: string;
  likes_count?: number;
  comments_count?: number;
  created_at?: string;
}
