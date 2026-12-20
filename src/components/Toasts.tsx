import { ToastContainer } from "react-toastify";

/**
 * The toast container as our own island. Mounting react-toastify's component
 * directly from Layout.astro made the dev server load a second copy of the
 * library, and toasts from app code never reached the container.
 */
export const Toasts = () => <ToastContainer />;
