import React from 'react';
import { 
  Plane, 
  Hotel, 
  Utensils, 
  Ticket, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Plus
} from 'lucide-react';
import { type Booking, MOCK_BOOKINGS } from '../data/mockData';

interface BookingsPageProps {
  bookings?: Booking[];
  onAddToCalendar: (bookingTitle: string) => void;
}

export const BookingsPage: React.FC<BookingsPageProps> = ({
  bookings = MOCK_BOOKINGS,
  onAddToCalendar
}) => {
  const getBookingIcon = (type: string) => {
    switch (type) {
      case 'flight': return Plane;
      case 'hotel': return Hotel;
      case 'restaurant': return Utensils;
      default: return Ticket;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Travel Vault
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900 mt-2">
            Bookings & Passes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Flight tickets, hotel reservations, dinner cruises, and spa vouchers in one place.
          </p>
        </div>

        <button
          onClick={() => alert('New booking added to vault!')}
          className="px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Booking</span>
        </button>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {bookings.map(item => {
          const Icon = getBookingIcon(item.type);
          const isConfirmed = item.status === 'confirmed';

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                <div className="flex items-start gap-4">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0"
                  />

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 ${
                        isConfirmed 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {isConfirmed && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                        {item.status}
                      </span>
                      
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Icon className="w-3 h-3 text-teal-600" />
                        {item.type}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-slate-900 text-lg">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 font-medium">
                      Provider: {item.provider}
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-lg font-extrabold text-slate-900 block">
                    ${item.price}
                  </span>
                  {item.confirmationCode && (
                    <span className="text-[11px] text-teal-700 font-mono font-bold bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                      Code: {item.confirmationCode}
                    </span>
                  )}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Calendar className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{item.time}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <span className="text-slate-500 font-normal italic">
                  {item.details}
                </span>

                <button
                  onClick={() => onAddToCalendar(item.title)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-teal-600" />
                  <span>Sync to Calendar</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
