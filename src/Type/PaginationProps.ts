export 
type PaginationProps = {
  page: number;
  totalPages: number;
  limit: number;
  setLimit: (limit: number) => void;
  setPage: (page: number) => void;
  totalPosts: number;
}
