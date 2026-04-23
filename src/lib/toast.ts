import { toast } from 'sonner'

/**
 * Trigger a toast notification based on API status code
 * @param status - API status code (e.g., 200, 400, 500)
 * @param message - Notification message
 */
export function toastByStatus(status: number | string, message: string) {
  const statusCode = Number(status)

  if (statusCode >= 200 && statusCode < 300) {
    toast.success(message)
  } else if (statusCode >= 400) {
    toast.error(message)
  } else if (statusCode === 102) {
    toast.loading(message)
  } else {
    toast(message)
  }
}

export { toast }
