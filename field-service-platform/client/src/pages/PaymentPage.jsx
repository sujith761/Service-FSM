// ============================================================
// FSM Pro — Payment Page
// Animated payment flow with method selection
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Smartphone, Banknote, Check, Shield } from 'lucide-react';
import { GlassCard } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { formatCurrency } from '@shared/utils/helpers';

const methods = [
  { id: 'Online', icon: CreditCard, label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
  { id: 'UPI', icon: Smartphone, label: 'UPI Payment', desc: 'Google Pay, PhonePe, Paytm' },
  { id: 'Cash', icon: Banknote, label: 'Cash on Completion', desc: 'Pay the technician directly' },
];

export default function PaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [service, setService] = useState(null);
  const [method, setMethod] = useState('Online');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    BookingService.getOne(bookingId).then(async (bk) => {
      if (!bk) return;
      setBooking(bk);
      const svc = await ServiceService.getOne(bk.serviceId);
      setService(svc);
    });
  }, [bookingId]);

  const handlePay = async () => {
    setProcessing(true);
    try {
      await BookingService.processPayment(bookingId, method);
      setSuccess(true);
    } catch (err) {
      alert(err.message);
    }
    setProcessing(false);
  };

  if (!booking || !service) return null;

  const amount = booking.inspectionQuote || booking.amount;

  if (success) {
    return (
      <div className="max-w-md mx-auto py-12">
        <GlassCard className="p-8 text-center" hover={false} gradient>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-xl shadow-emerald-500/30"
          >
            <Check className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Successful!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-2">Amount: {formatCurrency(amount)}</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">Method: {method}</p>
          <button onClick={() => navigate('/my-bookings')} className="btn-primary w-full">
            View My Bookings
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24 max-w-lg mx-auto">
      <Link to={`/booking/${bookingId}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-gray-900 dark:text-white">
        Payment
      </motion.h1>

      {/* Amount */}
      <GlassCard className="p-6 text-center" hover={false} gradient>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total Amount</p>
        <p className="text-4xl font-extrabold gradient-text">{formatCurrency(amount)}</p>
        <p className="text-sm text-gray-500 mt-2">For: {service.name}</p>
      </GlassCard>

      {/* Method selection */}
      <div className="space-y-3">
        <h2 className="font-semibold text-gray-900 dark:text-white">Payment Method</h2>
        {methods.map((m) => (
          <motion.button
            key={m.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setMethod(m.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
              method === m.id
                ? 'border-violet-500 bg-violet-50/50 dark:bg-violet-950/20 shadow-lg shadow-violet-500/10'
                : 'border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-900/30 hover:border-gray-300'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              method === m.id ? 'bg-violet-100 dark:bg-violet-900/30' : 'bg-gray-100 dark:bg-gray-800'
            }`}>
              <m.icon className={`w-5 h-5 ${method === m.id ? 'text-violet-600' : 'text-gray-400'}`} />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 dark:text-white">{m.label}</p>
              <p className="text-xs text-gray-500">{m.desc}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              method === m.id ? 'border-violet-500' : 'border-gray-300'
            }`}>
              {method === m.id && <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Security note */}
      <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
        <Shield className="w-4 h-4" />
        <span>Your payment is secured with 256-bit encryption</span>
      </div>

      {/* Pay button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handlePay}
        disabled={processing}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {processing ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>Pay {formatCurrency(amount)} <CreditCard className="w-4 h-4" /></>
        )}
      </motion.button>
    </div>
  );
}
