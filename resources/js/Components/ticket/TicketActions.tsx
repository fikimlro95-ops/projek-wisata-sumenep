"use client";

import { Download, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/primitives";

export function TicketActions({ code, title, date, time, location }: {
  code: string; title: string; date: string; time: string; location: string;
}) {
  async function share() {
    const url = `${window.location.origin}/ticket/${code}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `E-ticket ${title} — PANTAIgo`, text: `E-ticket PANTAIgo untuk ${title} (${code})`, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link e-ticket disalin 🔗");
      }
    } catch { /* user cancelled */ }
  }

  function download() {
    window.print();
    toast.info("Gunakan “Save as PDF” pada dialog print untuk menyimpan tiket.", { duration: 5000 });
  }

  return (
    <div className="no-print mt-5 grid grid-cols-2 gap-3">
      <Button variant="outline" onClick={download} className="h-12">
        <Download size={16} /> <span className="hidden sm:inline">Download Ticket</span><span className="sm:hidden">Unduh</span>
      </Button>
      <Button variant="outline" onClick={share} className="h-12">
        <Share2 size={16} /> <span className="hidden sm:inline">Share Ticket</span><span className="sm:hidden">Share</span>
      </Button>
    </div>
  );
}
