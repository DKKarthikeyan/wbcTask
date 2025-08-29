export type ModalProps = {
  isOpen: boolean;
  isBulkDelete?: boolean;
  IdToDelete:  number | null;
  handleDelete: (id: number | null) => Promise<void>;
  handleDeleteCancel: () => void;
  deleteContent: string;
};
