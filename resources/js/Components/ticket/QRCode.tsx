"use client";

import { useEffect, useState } from "react";

export function QRCodeImage({ payload, size = 220, className }: { payload: string; size?: number; className?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    import("qrcode")
      .then((QR) =>
        QR.toDataURL(payload, {
          width: Math.max(size * 2, 400),
          margin: 2,
          errorCorrectionLevel: "M",
          color: { dark: "#000000", light: "#FFFFFF" },
        })
      )
      .then((url) => { if (alive) setSrc(url); });
    return () => { alive = false; };
  }, [payload, size]);
  if (!src) return <div className="skeleton rounded-2xl" style={{ width: size, height: size }} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="QR Code e-ticket" width={size} height={size} className={className} />;
}
