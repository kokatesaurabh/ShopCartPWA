import { useToast } from "@/hooks/use-toast";

interface ToastNotificationsProps {
  message: string;
  type?: "success" | "error" | "info";
}

export function showToastNotification(message: string, type: "success" | "error" | "info" = "success") {
  const { toast } = useToast();
  
  toast({
    title: type === "success" ? "Success" : type === "error" ? "Error" : "Info",
    description: message,
    variant: type === "error" ? "destructive" : "default",
  });
}
