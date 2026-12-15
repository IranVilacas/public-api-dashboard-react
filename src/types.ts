export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  company?: { name: string };
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface DashboardData {
  users: User[];
  posts: Post[];
  todos: Todo[];
}

export type StatusFilter = 'all' | 'completed' | 'pending';
export type SortOption = 'id-asc' | 'id-desc' | 'title-asc' | 'title-desc';

export interface TodoFilters {
  search: string;
  status: StatusFilter;
  /** `null` significa "todos os usuários". */
  userId: number | null;
  sort: SortOption;
}
