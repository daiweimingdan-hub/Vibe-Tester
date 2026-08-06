import React, { useState } from 'react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-white border border-slate-200/90 rounded-3xl w-full max-w-md p-6 shadow-2xl relative text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        <div className="text-center space-y-3 mb-6">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100">
            <span className="material-symbols-outlined text-2xl font-bold">show_chart</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Get Started with Markets</h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Access institutional-grade market data, custom charts, real-time price alerts, and paper trading tools.
          </p>
        </div>

        {isSuccess ? (
          <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl text-center border border-emerald-200 font-extrabold text-xs animate-fadeIn">
            ✓ Welcome to Markets Terminal! Account initialized successfully.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Work Email Address</label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl font-bold text-xs cursor-pointer transition-all shadow-xs"
            >
              Create Free Account & Start Terminal
            </button>

            <div className="pt-3 border-t border-slate-100 text-center text-[11px] text-slate-400">
              By continuing, you agree to Markets Terms of Service & Privacy Policy.
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
