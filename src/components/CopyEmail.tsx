import { useEffect, useRef, useState } from "react";

const EMAIL = "ragavvignesviswanathan@gmail.com";

type Props = {
  className?: string;
  label?: string;
};

export const CopyEmail = ({ className = "", label = "Copy email" }: Props) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`cursor-pointer font-semibold transition-colors ${className}`}
    >
      {copied ? "Copied email!" : label}
    </button>
  );
};
