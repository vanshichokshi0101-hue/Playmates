import { useState } from "react";
import { X, MapPin, Star, ChevronRight, CheckCircle, AlertCircle } from "lucide-react";
import { TIME_SLOTS } from "@/lib/data";
import { useApp } from "@/lib/store";

const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});

export default function BookingModal({ venue, onClose }) {
  const { addBooking, allBookings, currentUser } = useApp();

  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [step, setStep] = useState("select");
  const [name, setName] = useState(currentUser?.name || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const formatDate = (d) =>
    d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

  const selectedFormattedDate = formatDate(DATES[selectedDate]);

  // Compute all booked slots for this specific venue and date in REAL TIME across all users
  const bookedSlotsForDate = allBookings
    .filter((b) => b.venueName === venue.name && b.date === selectedFormattedDate)
    .flatMap((b) => b.slots || []);

  const toggleSlot = (slot) => {
    // If the slot is already booked by another user for this venue & date
    if (bookedSlotsForDate.includes(slot)) {
      setErrorMsg(`Slot ${slot} has already been booked by another player!`);
      setTimeout(() => setErrorMsg(""), 4000);
      return;
    }

    if (!venue.availableSlots.includes(slot)) return;

    setErrorMsg("");
    setSelectedSlots((prev) =>
      prev.includes(slot)
        ? prev.filter((s) => s !== slot)
        : [...prev, slot]
    );
  };

  const totalHours = selectedSlots.length;
  const totalAmount = totalHours * venue.pricePerHour;

  const handleConfirmBooking = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      await addBooking({
        venueName: venue.name,
        sport: venue.sport,
        area: venue.area,
        date: selectedFormattedDate,
        slots: selectedSlots,
        amount: totalAmount,
        userName: name,
        userPhone: phone,
      });
      setStep("success");
    } catch (err) {
      setErrorMsg(err.message || "Failed to book slot.");
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm px-4">
        <div className="bg-card rounded-2xl p-8 max-w-sm w-full text-center border border-border shadow-xl">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            Booking Confirmed!
          </h2>
          <p className="text-muted-foreground text-sm mb-4">
            Your slot at <strong>{venue.name}</strong> has been booked for{" "}
            {selectedFormattedDate}.
          </p>
          <div className="bg-secondary rounded-xl p-4 text-left mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Slots</span>
              <span className="font-medium text-foreground text-right">
                {selectedSlots.join(", ")}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium text-foreground">
                {totalHours} hour{totalHours > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Paid</span>
              <span className="font-bold text-primary">
                ₹{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm px-0 sm:px-4">
      <div className="bg-card w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl border border-border shadow-xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-card/95 backdrop-blur border-b border-border flex items-center justify-between px-5 py-4 rounded-t-2xl z-10">
          <div>
            <h2 className="font-semibold text-foreground">{venue.name}</h2>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
              <MapPin className="w-3 h-3" />
              {venue.area}
              <span className="mx-1">·</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {venue.rating}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: DATE & TIME SLOT SELECTION */}
          {step === "select" && (
            <>
              {/* Date Selector */}
              <div className="mb-5">
                <p className="text-sm font-semibold text-foreground mb-3">
                  Select Date
                </p>
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                  {DATES.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedDate(i);
                        setSelectedSlots([]);
                        setErrorMsg("");
                      }}
                      className={`flex flex-col items-center shrink-0 w-14 py-2.5 rounded-xl border text-xs font-medium transition-colors ${
                        selectedDate === i
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary text-muted-foreground border-border hover:border-primary/40"
                      }`}
                    >
                      <span className="uppercase text-[10px] opacity-70">
                        {d.toLocaleDateString("en-IN", { weekday: "short" })}
                      </span>
                      <span className="text-base font-bold mt-0.5">
                        {d.getDate()}
                      </span>
                      <span className="uppercase text-[10px] opacity-70">
                        {d.toLocaleDateString("en-IN", { month: "short" })}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots Grid */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-foreground">
                    Select Time Slots
                  </p>
                </div>

                {/* Status Legend Bar (Available, Sold, Selected - Excluding Bestseller) */}
                <div className="flex items-center gap-5 py-2 px-3 bg-secondary/30 rounded-xl mb-4 text-xs font-medium border border-border/50">
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded border-2 border-emerald-600 bg-background inline-block shrink-0" />
                    <span className="text-foreground">Available</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-muted border border-border opacity-60 inline-block shrink-0" />
                    <span className="text-muted-foreground">Sold</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded bg-emerald-600 border border-emerald-600 inline-block shrink-0" />
                    <span className="text-foreground">Selected</span>
                  </span>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isVenueAvailable = venue.availableSlots.includes(slot);
                    const isAlreadyBooked = bookedSlotsForDate.includes(slot);
                    const isUnavailable = !isVenueAvailable || isAlreadyBooked;
                    const selected = selectedSlots.includes(slot);

                    return (
                      <button
                        key={slot}
                        onClick={() => toggleSlot(slot)}
                        disabled={isUnavailable}
                        title={
                          isAlreadyBooked
                            ? "Sold"
                            : !isVenueAvailable
                              ? "Not available"
                              : "Available"
                        }
                        className={`py-2 rounded-lg text-xs font-medium transition-all ${
                          selected
                            ? "bg-emerald-600 text-white border-2 border-emerald-600 shadow-sm"
                            : isUnavailable
                              ? "bg-muted text-muted-foreground border border-border opacity-40 cursor-not-allowed line-through"
                              : "bg-background text-foreground border-2 border-emerald-600/70 hover:border-emerald-600 hover:bg-emerald-50/50"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bill summary */}
              {selectedSlots.length > 0 && (
                <div className="bg-accent rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-accent-foreground">
                      {totalHours} hour{totalHours > 1 ? "s" : ""} × ₹
                      {venue.pricePerHour.toLocaleString()}
                    </span>
                    <span className="font-bold text-foreground">
                      ₹{totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedFormattedDate} ({selectedSlots.join(", ")})
                  </p>
                </div>
              )}

              <button
                disabled={selectedSlots.length === 0}
                onClick={() => {
                  setErrorMsg("");
                  setStep("confirm");
                }}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* STEP 2: USER DETAILS & CONFIRMATION */}
          {step === "confirm" && (
            <>
              <div className="mb-5">
                <div className="bg-secondary rounded-xl p-4 mb-5 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Venue</span>
                    <span className="font-medium text-foreground">
                      {venue.name}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">
                      {selectedFormattedDate}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Slots</span>
                    <span className="font-medium text-foreground text-right max-w-[60%]">
                      {selectedSlots.join(", ")}
                    </span>
                  </div>
                  <div className="border-t border-border pt-2.5 flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="font-bold text-primary text-base">
                      ₹{totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep("select")}
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Back
                </button>
                <button
                  disabled={!name || !phone || loading}
                  onClick={handleConfirmBooking}
                  className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent" />
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
