import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

export default function useAutosave(data, callback, delay = 1000) {
  const timeoutRef = useRef(null);
  const isFirstRun = useRef(true);

  useEffect(() => {
    // Skip autosave on first render
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    // Clear any pending timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Trigger autosave after delay
    timeoutRef.current = setTimeout(async () => {
      toast.info("Saving...");
      try {
        await callback(data);
        toast.dismiss();
        toast.success("Saved!");
      } catch (err) {
        toast.dismiss();
        toast.error("Failed to save");
      }
    }, delay);

    return () => clearTimeout(timeoutRef.current);
  }, [data, callback, delay]);
}
