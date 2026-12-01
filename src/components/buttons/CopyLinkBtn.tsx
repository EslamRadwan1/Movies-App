import { ClipboardCheck, Share2 } from "lucide-react";
import { useState } from "react";

export default function CopyLinkBtn() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };
  return (
    <button
      title="Copy Link"
      aria-label="Copy Link"
      onClick={handleCopyLink}
      className="flex items-center gap-2 p-3 border border-accent rounded-full text-xs text-accent cursor-pointer transition-all duration-300 hover:bg-accent-container hover:text-on-accent-container"
      disabled={copied}
    >
      {copied ? (
        <>
          <ClipboardCheck size={18} strokeWidth={2.5} /> Link Copied
        </>
      ) : (
        <Share2 size={20} strokeWidth={2.5} />
      )}
    </button>
  );
}
