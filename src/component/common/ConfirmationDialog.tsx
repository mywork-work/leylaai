// component/common/ConfirmationDialog.tsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeConfirmationDialog } from "@/store/confirmationDialogSlice";
import { RootStore } from "@/store/store";

const ConfirmationDialog = () => {
  const dispatch = useDispatch();
  const { isOpen, type, title, message, onConfirm, confirmText, cancelText } =
    useSelector((state: RootStore) => state.confirmationDialog);

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    dispatch(closeConfirmationDialog());
  };

  const handleCancel = () => {
    dispatch(closeConfirmationDialog());
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex={-1}
      role="dialog"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={handleCancel}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        role="document"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleCancel}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <p>{message}</p>
          </div>
          <div className="modal-footer">
            {cancelText && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
              >
                {cancelText}
              </button>
            )}
            <button
              type="button"
              className={`btn ${
                type === "deleteConfirmation" ? "btn-danger" : "btn-primary"
              }`}
              onClick={handleConfirm}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationDialog;