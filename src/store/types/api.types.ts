export interface ApiResponse<T> {
  status: number;
  httpMessage: string;
  message: string;
  data: T;
  paging: Paging | null;
}

export interface Paging {
  page: number,
  size: number,
  totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
}