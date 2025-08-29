import React from "react";
import { RenderButton } from "../helper/HelperComponents/HelperComponent";
import type { ModalProps } from "../Type/ConfirmDeteleModel";

export const ConfirmDeleteModel: React.FC<ModalProps> = ({
  isOpen,
  isBulkDelete,
  IdToDelete,
  handleDelete,
  handleDeleteCancel,
  deleteContent,
}) => {
  if (!isOpen) return null;
  return (
    <div className="delete-confirm-modal">
      <div className="delete-confirm-content">
        <p>Are you sure you want to delete this {deleteContent}?</p>
        <div className="delete-confirm-buttons">
          <RenderButton
          type="button"
            functionName={() => {
              if (IdToDelete !== null && !isBulkDelete) {
                handleDelete(IdToDelete);
              }
              if (isBulkDelete) {
                handleDelete(null);
              }
            }}
            className="confirm-button"
            text="Delete"
          />
          <RenderButton
          type="button"
            functionName={handleDeleteCancel}
            className="cancel-button"
            text="Cancel"
          />
        </div>
      </div>
    </div>
  );
};
