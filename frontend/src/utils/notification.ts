import toast, { ToastOptions } from "react-hot-toast";

const toastOptions: ToastOptions = {
  position: "bottom-center",
};

export function toastSuccess(message: string, options?: ToastOptions) {
  const mergedOptions = { ...toastOptions, ...options };
  toast.success(message, mergedOptions);
}

export function toastError(message: string, options?: ToastOptions) {
  const mergedOptions = { ...toastOptions, ...options };
  toast.error(message, mergedOptions);
}
