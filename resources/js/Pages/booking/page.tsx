import { Head, Link } from "@inertiajs/react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BookingProgress } from "@/components/booking/BookingProgress";
import { BookingForm } from "@/components/booking/BookingForm";
import { formatDateID } from "@/lib/utils";

export default function BookingPage({ activity, slot, initialPax, user }: Record<string, any>) {
  return (
    <>
      <Head title="Booking" />
      <Navbar />
      <main className="container-x max-w-3xl pb-24 pt-28">
        <BookingProgress current={2} />
        <h1 className="mt-6 font-display text-2xl font-extrabold sm:text-3xl">Lengkapi Data Booking</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {activity.name} • {formatDateID(slot.date, { withDay: true })} • {slot.time}
        </p>

        <BookingForm
          activity={activity}
          slot={slot}
          initialPax={initialPax}
          user={user}
        />
      </main>
      <Footer />
    </>
  );
}
