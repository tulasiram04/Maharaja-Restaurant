// src/components/Booking.tsx
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Calendar, Users, Clock, X, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { Mandala } from "./Mandala";
import { toast, Toaster } from "sonner";

// Helper to format Date as "Weekday, Month DD, YYYY"
function formatDisplayDate(date: Date | null): string {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function Booking() {
  // Modal visibility state
  const [open, setOpen] = useState(false);

  // Controlled form states
  const [fullName, setFullName] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [guests, setGuests] = useState(2);

  // Calendar open/close state
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setShowCalendar(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const timeSlots = [
    "5:30 PM", "6:00 PM", "6:30 PM",
    "7:00 PM", "7:30 PM", "8:00 PM",
    "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  // Validation & submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !selectedDate || !selectedTime || !guests) {
      toast.error("Incomplete Details", {
        description: "Please fill in all reservation details before confirming.",
        duration: 4000,
      });
      return;
    }
    
    // Process reservation
    console.log("Reservation submitted", {
      fullName,
      date: selectedDate.toDateString(),
      time: selectedTime,
      guests,
    });
    
    // Premium Toast alert for success
    toast.success("Reservation Confirmed", {
      description: `Table for ${guests} guests on ${selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at ${selectedTime}.`,
      duration: 6000,
    });
    
    // Reset state & close modal after a slight delay
    setFullName("");
    setSelectedDate(null);
    setSelectedTime("");
    setGuests(2);
    setOpen(false);
  };

  return (
    <section id="book" className="relative overflow-hidden py-32">
      {/* Sonner Premium Toaster configuration */}
      <Toaster 
        position="top-center" 
        theme="dark" 
        toastOptions={{
          style: {
            background: "#161616",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#ffffff",
            borderRadius: "16px",
            fontFamily: "Inter, sans-serif",
            padding: "16px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          },
          descriptionStyle: {
            color: "rgba(255,255,255,0.5)",
            fontSize: "12px",
            marginTop: "4px",
          }
        }}
      />

      {/* Cinematic dark luxury glow behind reservation area */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#161616] to-[#111] opacity-80" />
      <Mandala
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15"
        size={900}
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center z-10">
        <div className="text-xs uppercase tracking-[0.3em] text-primary">— Reservations</div>
        <h2 className="mt-4 font-display text-5xl md:text-7xl">
          Be our <span className="italic text-gradient-gold">honored</span> guest
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-muted-foreground text-sm md:text-base leading-relaxed">
          Only 24 tables. Each evening is plated by hand. Reserve early — Saturdays fill three weeks ahead.
        </p>
        <button
          onClick={() => setOpen(true)}
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 hover:scale-105"
        >
          Reserve a Table
        </button>
      </div>

      {/* Reservation Modal */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Smooth background overlay blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />

            {/* Premium Glassmorphic Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-[440px] rounded-3xl bg-[#141414] border border-white/[0.08] p-8 md:p-10 shadow-2xl z-10 select-none overflow-visible"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Premium Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute right-6 top-6 text-muted-foreground hover:text-white transition-colors duration-200 focus:outline-none"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-semibold mb-2">
                RESERVE
              </div>
              <h3 className="font-display text-3xl text-white tracking-wide mb-8">
                Tonight, perhaps?
              </h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                
                {/* Full Name */}
                <div className="flex flex-col gap-2 text-left">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500/80 font-semibold font-sans">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.08] bg-black/40 hover:bg-black/60 px-4 py-3 text-sm text-white outline-none transition-all duration-200 focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/30 placeholder-white/20 font-sans"
                    />
                  </div>
                </div>

                {/* Date Picker (Bespoke Luxury Custom Calendar Dropdown) */}
                <div className="flex flex-col gap-2 text-left relative" ref={calendarRef}>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500/80 font-semibold font-sans">
                    Date
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCalendar(!showCalendar)}
                    className="w-full rounded-xl border border-white/[0.08] bg-black/40 hover:bg-black/60 px-4 py-3 text-sm text-white text-left flex items-center justify-between outline-none transition-all duration-200 focus:border-amber-500/40 focus:ring-1 focus:ring-amber-500/30 font-sans"
                  >
                    <span className={selectedDate ? "text-white" : "text-white/20"}>
                      {selectedDate ? formatDisplayDate(selectedDate) : "Select date"}
                    </span>
                    <Calendar size={16} className="text-muted-foreground opacity-60" />
                  </button>

                  <AnimatePresence>
                    {showCalendar && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 right-0 top-full mt-2 z-50 bg-[#1a1a1a] border border-white/[0.08] rounded-2xl p-4 shadow-2xl"
                      >
                        <CustomCalendar
                          selectedDate={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date);
                            setShowCalendar(false);
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Time Selection (Sleek dinner session slot grid) */}
                <div className="flex flex-col gap-2 text-left">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500/80 font-semibold font-sans">
                    Select Session Time
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 rounded-xl border text-xs font-semibold tracking-wider font-sans transition-all duration-200 ${
                            isSelected
                              ? "bg-gradient-to-r from-amber-400 to-amber-600 border-transparent text-black shadow-lg shadow-amber-500/20 font-bold"
                              : "border-white/[0.08] bg-black/40 hover:bg-black/60 text-white/80 hover:text-amber-400"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guests Stepper (Sleek luxury stepper, NO raw input clashing) */}
                <div className="flex flex-col gap-2 text-left">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-amber-500/80 font-semibold font-sans">
                    Guests
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/40 px-4 py-3">
                    <span className="text-sm text-white/80 font-sans flex items-center gap-2">
                      <Users size={16} className="text-muted-foreground opacity-60" />
                      Table size
                    </span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
                        className="w-8 h-8 rounded-full border border-white/20 hover:border-amber-400 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all duration-200 active:scale-90"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold text-white w-6 text-center font-sans">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((prev) => Math.min(20, prev + 1))}
                        className="w-8 h-8 rounded-full border border-white/20 hover:border-amber-400 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all duration-200 active:scale-90"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Confirm Button */}
                <button
                  type="submit"
                  className="w-full mt-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-6 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Confirm Reservation
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ---------- Premium Custom Calendar component ----------
function CustomCalendar({
  selectedDate,
  onSelect,
}: {
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
}) {
  const [navDate, setNavDate] = useState(new Date(selectedDate || new Date()));
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = navDate.getFullYear();
  const month = navDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const blanks = Array(firstDay).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1));
  const allCells = [...blanks, ...days];

  const handlePrevMonth = () => {
    setNavDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setNavDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="w-full select-none">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4 px-1">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="text-white/60 hover:text-amber-400 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-semibold text-white font-display tracking-wide">
          {monthNames[month]} {year}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          className="text-white/60 hover:text-amber-400 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Weekday Initials */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <span key={day} className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest font-sans">
            {day}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {allCells.map((cell, index) => {
          if (!cell) {
            return <div key={`blank-${index}`} className="w-8 h-8" />;
          }

          const isPast = cell < today;
          const isSelected = selectedDate &&
            cell.getDate() === selectedDate.getDate() &&
            cell.getMonth() === selectedDate.getMonth() &&
            cell.getFullYear() === selectedDate.getFullYear();

          return (
            <button
              key={cell.toString()}
              type="button"
              disabled={isPast}
              onClick={() => onSelect(cell)}
              className={`w-8 h-8 rounded-full text-xs font-sans transition-all duration-150 flex items-center justify-center ${
                isSelected
                  ? "bg-gradient-to-r from-amber-400 to-amber-600 text-black font-extrabold shadow-md shadow-amber-500/30 scale-110"
                  : isPast
                  ? "text-white/20 cursor-not-allowed"
                  : "text-white/80 hover:bg-white/10 hover:text-amber-400 active:scale-95"
              }`}
            >
              {cell.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
