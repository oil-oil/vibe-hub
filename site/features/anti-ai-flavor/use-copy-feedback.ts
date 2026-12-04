import { useEffect, useRef, useState } from "react";

export function useCopyFeedback() {
  const [copied, setCopied] = useState(false);
  const mountedRef = useRef(true);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function copyText(text: string) {
    const onCopied = () => {
      if (!mountedRef.current) return;
      setCopied(true);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1600);
    };
    if (!navigator.clipboard) return;
    void navigator.clipboard.writeText(text).then(onCopied, () => {});
  }

  return [copied, copyText] as const;
}
