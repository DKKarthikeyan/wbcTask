import type {
  DataTableRowEvent,
  DataTableValue,
  DataTablePageEvent,
  DataTableFilterEvent,
  DataTableSortEvent,
  DataTable,
} from "primereact/datatable";
import type { transformedUserTableType } from "../Users/userType";

export type ColumnDef<T extends DataTableValue> = {
  field?: keyof T;
  header: string;
  isFrozen?: boolean;
  sortable?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  body?: (rowData: T) => React.ReactNode;
  filterElement?: React.ReactNode;
  filterField?: keyof T;
  dataType?: "date" | "string" | "number";
  style?: React.CSSProperties;
  headerClassName?: string;
  columnClassName?:string;
};

export type GridTableProps<T extends DataTableValue> = {
  refdt?: React.RefObject<DataTable<T[]> | null>,
  selectedItems?: T[];
  onSelectionChange?: (e: { value: any }) => void;
  data?: T[];
  isTableLoading?: boolean;
  totalRecords?: number;
  columns: ColumnDef<T>[];
  filters?: any;
  globalFilterFields?: (keyof T)[];
  searchTerm?: string;
  emptyMessage?: React.ReactNode;
  headerSelectCheckBox?:boolean,
  scrollable?: boolean;
  scrollHeight?: string;
  onRowClick?: (e: DataTableRowEvent) => void;
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  sortField?: keyof T |string;
  sortOrder?: 1 | -1;
  className?: string;
  entries: string;
   onSort?: (e: DataTableSortEvent) => void;
  
  onPageChange?: (e: DataTablePageEvent) => void;
  onFilter?: (e: DataTableFilterEvent) => void;
  lazy?: boolean;
  first?: number;
};
