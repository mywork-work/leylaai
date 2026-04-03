// store/confirmationDialogSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ConfirmationDialogState {
  isOpen: boolean;
  type: string;
  title: string;
  message: string;
  onConfirm: (() => void) | null;
  confirmText?: string;
  cancelText?: string;
}

const initialState: ConfirmationDialogState = {
  isOpen: false,
  type: "",
  title: "",
  message: "",
  onConfirm: null,
  confirmText: "Confirm",
  cancelText: "Cancel",
};

const confirmationDialogSlice = createSlice({
  name: "confirmationDialog",
  initialState,
  reducers: {
    openConfirmationDialog: (
      state,
      action: PayloadAction<{
        type: string;
        title: string;
        message: string;
        onConfirm: () => void;
        confirmText?: string;
        cancelText?: string;
      }>
    ) => {
      state.isOpen = true;
      state.type = action.payload.type;
      state.title = action.payload.title;
      state.message = action.payload.message;
      state.onConfirm = action.payload.onConfirm;
      state.confirmText = action.payload.confirmText || "Confirm";
      state.cancelText = action.payload.cancelText || "Cancel";
    },
    closeConfirmationDialog: (state) => {
      state.isOpen = false;
      state.type = "";
      state.title = "";
      state.message = "";
      state.onConfirm = null;
      state.confirmText = "Confirm";
      state.cancelText = "Cancel";
    },
  },
});

export const { openConfirmationDialog, closeConfirmationDialog } = confirmationDialogSlice.actions;
export default confirmationDialogSlice.reducer;