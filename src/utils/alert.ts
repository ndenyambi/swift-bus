import Swal, { SweetAlertIcon } from "sweetalert2";

export default function sweetAlert(icon: SweetAlertIcon, title: string) {
  return Swal.fire({
    toast: true,
    position: "top-end", // Can be 'top', 'top-end', 'bottom', etc.
    icon, // Can be 'success', 'error', 'warning', 'info', or 'question'
    title,
    showConfirmButton: false,
    timer: 3000, // Auto-close after 3 seconds
    timerProgressBar: true, // Show progress bar
  });
}
