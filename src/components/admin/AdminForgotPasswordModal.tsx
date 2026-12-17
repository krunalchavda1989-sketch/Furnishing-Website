import React, { useState } from 'react';
import { X, Mail, KeyRound, CheckCircle2, ArrowRight, ShieldAlert } from 'lucide-react';
import { requestAdminPasswordReset } from '../../lib/supabase';

interface AdminForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (newPassword: string) => void;
}

export const AdminForgotPasswordModal: React.FC<AdminForgotPasswordModalProps> = ({
  isOpen,
  onClose
}) => {
  const [step, setStep] = useState<'email' | 'sent'>('email');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid admin email address.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    const { error: resetErr } = await requestAdminPasswordReset(email);
    setIsSubmitting(false);

    if (resetErr) {
      setError(resetErr);
      return;
    }
    setStep('sent');
  };

  const handleClose = () => {
    setStep('email');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-[#0F1714] border border-[#C9A56A]/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-[#E9DFD1]">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#8C9A90] hover:text-[#C9A56A] hover:bg-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 rounded-full border border-[#C9A56A] bg-[#C9A56A]/15 flex items-center justify-center mx-auto text-[#C9A56A]">
            <KeyRound className="w-6 h-6 text-[#C9A56A]" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">Reset Admin Password</h3>
          <p className="text-xs text-[#8C9A90]">
            {step === 'email'
              ? 'Enter your registered Master Curator email address to receive a secure Supabase recovery link.'
              : 'Recovery instructions processed.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleSendResetLink} className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-[#C9A56A] font-semibold block mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#C9A56A] focus:outline-none text-sm text-white placeholder-white/40"
                  placeholder="admin@atelier-living.com"
                  required
                />
                <Mail className="w-4 h-4 text-[#C9A56A] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C9A56A] via-[#E6C894] to-[#C9A56A] text-[#0F1714] font-bold text-xs uppercase tracking-widest shadow-lg hover:brightness-110 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{isSubmitting ? 'Sending Recovery Link...' : 'Send Recovery Link'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="text-center space-y-4 py-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <p className="text-xs text-[#E9DFD1] leading-relaxed">
              If an active administrator account exists for <strong className="text-white">{email}</strong>, a password recovery link has been dispatched via Supabase Auth.
            </p>
            <button
              onClick={handleClose}
              className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Return to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
