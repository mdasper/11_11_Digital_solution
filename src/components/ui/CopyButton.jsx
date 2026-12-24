import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const CopyButton = ({ text, label = 'Copy', className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 min-h-[36px] rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 active:scale-[0.97] ${className}`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-teal shrink-0" />
      ) : (
        <Copy className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{copied ? 'Copied' : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${text} copied to clipboard` : ''}
      </span>
    </button>
  );
};

export default CopyButton;
