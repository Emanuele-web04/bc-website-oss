"use client";

import { useState } from "react";
import { IoQrCode } from "react-icons/io5";
import QRModal from "./qr-modal";
import { cn } from "@/lib/utils";

interface QRButtonProps {
  url: string;
  className?: string;
}

export default function QRButton({ url, className }: QRButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={cn(
          "small-button",
          className
        )}
        aria-label="Show QR code"
      >
        <IoQrCode className="w-4 h-4" />
      </button>

      <QRModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        url={url}
      />
    </>
  );
}
