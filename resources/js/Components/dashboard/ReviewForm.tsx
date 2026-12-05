"use client";

import { useState } from "react";
import { router } from "@inertiajs/react";
import axios from "axios";
import { motion } from "framer-motion";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";
import { Button, Textarea, Card } from "@/components/ui/primitives";
import { timeAgo } from "@/lib/utils";

export function ReviewForm({ 
  booking, 
  onSuccess 
}: { 
  booking: { id: string; code: string; activityId: string; activityName: string };
  onSuccess?: () => void;
}) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    if (rating === 0) { toast.error("Pilih rating bintang dulu ya"); return; }
    if (comment.trim().length < 4) { toast.error("Ceritakan pengalamanmu (min. 4 karakter)"); return; }
    setSubmitting(true);
    try {
      const res = await axios.post("/api/reviews", {
        activityId: booking.activityId,
        bookingId: booking.id,
        rating,
        comment: comment.trim(),
      });
      setSubmitting(false);
      toast.success("Terima kasih atas reviewnya! ⭐ Ulasanmu kini tayang di PantaiGo!");
      if (onSuccess) {
        onSuccess();
      }
      router.reload();
    } catch (err: any) {
      setSubmitting(false);
      const msg = err.response?.data?.error || err.response?.data?.message || "Gagal mengirim review";
      toast.error(msg);
    }
  }

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display font-extrabold">{booking.activityName}</p>
        <span className="font-mono text-xs text-muted-foreground">{booking.code}</span>
      </div>
      <div className="mt-3 flex items-center gap-1" role="radiogroup" aria-label="Pilih rating">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={rating === i}
            aria-label={`${i} bintang`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(i)}
            className="p-0.5 transition-transform hover:scale-125"
          >
            <motion.span animate={hover === i ? { scale: 1.15, rotate: 6 } : { scale: 1, rotate: 0 }} transition={{ duration: 0.15 }}>
              <Star size={28} className={(hover || rating) >= i ? "fill-highlight text-highlight" : "fill-muted text-muted"} strokeWidth={0} />
            </motion.span>
          </button>
        ))}
      </div>
      <Textarea
        className="mt-3"
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Ceritakan pengalamanmu: instruktur, alat, pemandangan…"
        maxLength={600}
      />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">Foto opsional — bisa ditambahkan setelah integrasi storage.</p>
        <Button size="sm" onClick={submit} disabled={submitting}>
          {submitting ? "Mengirim…" : <>Kirim Review <Send size={13} /></>}
        </Button>
      </div>
    </Card>
  );
}

export function MyReviewItem({ review }: { review: { id: string; rating: number; comment: string; createdAt: string; activityName: string } }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-extrabold">{review.activityName}</p>
        <span className="text-xs text-muted-foreground">{timeAgo(review.createdAt)}</span>
      </div>
      <div className="mt-1 flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} size={14} className={i <= review.rating ? "fill-highlight text-highlight" : "fill-muted text-muted"} strokeWidth={0} />
        ))}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
    </Card>
  );
}
