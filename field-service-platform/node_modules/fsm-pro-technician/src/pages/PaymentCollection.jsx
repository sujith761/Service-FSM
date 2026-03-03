import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { GlassCard } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import { formatCurrency } from '@shared/utils/helpers';

export default function PaymentCollection() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [method, setMethod] = useState('Cash');
  const [done, setDone] = useState(false);

  useEffect(() => { BookingService.getOne(bookingId).then(setBooking); }, [bookingId]);

  const collect = async () => {
    await BookingService.processPayment(bookingId, method);
    setDone(true);
  };

  if (!booking) return null;
  const amount = booking.inspectionQuote || booking.amount;

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Payment Collection</h1>
      <GlassCard className="p-6" hover={false}>
        <p className="text-sm text-gray-500">Amount</p>
        <p className="text-3xl font-bold gradient-text mb-4">{formatCurrency(amount)}</p>
        <select value={method} onChange={(e) => setMethod(e.target.value)} className="glass-input mb-4">
          <option>Cash</option>
          <option>Online</option>
          <option>UPI</option>
        </select>
        <button className="btn-primary w-full" onClick={collect}>Collect Payment</button>
        {done && <p className="text-sm text-emerald-600 mt-3">Payment marked successful.</p>}
      </GlassCard>
    </div>
  );
}
