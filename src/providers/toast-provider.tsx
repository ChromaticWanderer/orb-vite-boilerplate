import { Toaster } from "sonner";
import { useTheme } from "@/hooks/use-theme";

export function ToastProvider() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      theme={resolvedTheme}
      position="bottom-right"
      richColors
      closeButton
    />
  );
}
