import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = ['1:30 PM', '3:00 PM', '7:00 PM', '8:30 PM', '10:00 PM'];

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [guests, setGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[3]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const handleClose = () => {
    setConfirmed(false);
    setGuestName('');
    setGuestPhone('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2023]/75 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-ticket-reveal relative w-full max-w-md bg-[#F7F4EE] text-[#132224] border border-[#B89352]/60 p-7 sm:p-8 shadow-2xl text-left"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close reservation dialog"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center hover:bg-[#EFEAE0] text-[#0B2023] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-14 h-14 text-[#8A672B] mx-auto mb-4" strokeWidth={1.6} />
            <h3 className="font-display text-3xl font-bold text-[#0B2023]">
              We look forward to welcoming you, {guestName || 'guest'}
            </h3>
            <p className="mt-3 text-sm text-[#4F6264] leading-relaxed">
              Your table for <strong className="text-[#0B2023] tabular-nums">{guests}</strong> at{' '}
              <strong className="text-[#0B2023]">{selectedTime}</strong> is confirmed at {RESTAURANT_INFO.district}.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#8A672B]">
                {RESTAURANT_INFO.brand} · {RESTAURANT_INFO.city}
              </p>
              <h3 id="reserve-title" className="mt-1 font-display text-3xl font-bold text-[#0B2023]">
                Reserve a table
              </h3>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#0B2023] mb-2">
                Guests
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 4, 6, 8].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGuests(num)}
                    className={`py-2.5 text-sm font-semibold tabular-nums border transition-colors cursor-pointer ${
                      guests === num
                        ? 'bg-[#0B2023] text-[#F7F4EE] border-[#0B2023]'
                        : 'bg-white text-[#132224] border-[#D9D0C1] hover:border-[#8A672B]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#0B2023] mb-2">
                Preferred time
              </span>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedTime === slot
                        ? 'bg-[#8A672B] text-[#F7F4EE] border-[#8A672B]'
                        : 'bg-white text-[#132224] border-[#D9D0C1] hover:border-[#8A672B]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="reserve-name" className="block text-sm font-medium text-[#0B2023] mb-1.5">
                Name
              </label>
              <input
                id="reserve-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-white border border-[#D9D0C1] focus:border-[#8A672B] focus:outline-none px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="reserve-phone" className="block text-sm font-medium text-[#0B2023] mb-1.5">
                Phone number
              </label>
              <input
                id="reserve-phone"
                type="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+966 5X XXX XXXX"
                className="w-full bg-white border border-[#D9D0C1] focus:border-[#8A672B] focus:outline-none px-4 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0B2023] hover:bg-[#15363B] text-[#F7F4EE] py-3.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              Confirm reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
