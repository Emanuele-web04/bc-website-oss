"use client";

import { useState } from "react";
import { IoCheckmark, IoLink } from "react-icons/io5";
import { cn } from "@/lib/utils";

interface CopyLinkButtonProps {
  url: string;
  className?: string;
}

export default function CopyLinkButton({ url, className }: CopyLinkButtonProps) {
    const [isCopied, setIsCopied] = useState("");

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setIsCopied(url);
        setTimeout(() => setIsCopied(""), 2000);
    }

  return (
    <>
      <button
        onClick={handleCopy}
        className={cn(
          "small-button",
          className
        )}
        aria-label="Show QR code"
      >
        {isCopied ? <IoCheckmark className="w-4 h-4" /> : <IoLink className="w-4 h-4" />}
      </button>

    </>
  );
}
