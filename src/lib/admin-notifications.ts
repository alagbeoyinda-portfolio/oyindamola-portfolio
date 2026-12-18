"use client";

import { toast } from "sonner";

export const adminNotifications = {
  success(message: string, description?: string) {
    toast.success(message, { description });
  },

  error(message: string, description?: string) {
    toast.error(message, { description });
  },

  loading(message: string) {
    return toast.loading(message);
  },

  dismiss(toastId?: string | number) {
    toast.dismiss(toastId);
  },

  created(item: string) {
    toast.success(`${item} created successfully.`);
  },

  updated(item: string) {
    toast.success(`${item} updated successfully.`);
  },

  deleted(item: string) {
    toast.success(`${item} deleted successfully.`);
  },
};
