import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, User as UserIcon, Phone, Sparkles } from 'lucide-react';
import { User } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ModalPortal } from './ModalPortal';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const { language, t } = useLanguage();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: name.trim() || (isRegister ? 'Pelanggan Baru' : email.split('@')[0] || 'Member AI Store'),
        email: email.trim() || 'user@aistore.id',
        phone: phone.trim() || '081234567890',
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name || email || 'random')}`,
        isVerifiedBuyer: true,
      };

      onLoginSuccess(newUser);
      setIsLoading(false);
      onClose();
    }, 600);
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div className="modal-content bg-[#17171D] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-[0_0_40px_rgba(255,122,0,0.18)] border border-[rgba(255,122,0,0.32)] relative font-space text-[#FFFFFF]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-[#111116] border border-white/15 text-[#A1A1AA] hover:border-[#FF7A00] hover:text-white p-1.5 rounded-lg transition-colors duration-150 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF7A00] to-[#FF9D24] text-[#09090D] flex items-center justify-center mx-auto mb-3 shadow-[0_0_18px_rgba(255,122,0,0.45)]">
            <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h3 className="text-xl font-black text-[#FFFFFF] uppercase tracking-tight font-display">
            {isRegister ? t('auth.register_title') : t('auth.signin_title')}
          </h3>
          <p className="text-xs text-[#A1A1AA] mt-1 max-w-xs mx-auto font-medium">
            {isRegister ? t('auth.register_subtitle') : t('auth.signin_subtitle')}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {isRegister && (
            <div>
              <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                {t('auth.name_label')}
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#FF7A00] absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rian Pratama"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/60 focus:outline-hidden transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
              {t('auth.email_label')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#FF7A00] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/60 focus:outline-hidden transition-colors"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                {t('auth.phone_label')}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#FF7A00] absolute left-3 top-2.5" />
                <input
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/60 focus:outline-hidden transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
              {t('auth.password_label')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#FF7A00] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/60 focus:outline-hidden transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="chakra-btn-primary w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider mt-4 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-[#09090D] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{isRegister ? t('auth.register_btn') : t('auth.signin_btn')}</span>
              </>
            )}
          </button>
        </form>

        {/* Switch between Login and Register */}
        <div className="text-center mt-5 pt-4 border-t border-white/10 text-xs text-[#A1A1AA]">
          {isRegister ? (
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className="font-black text-[#FF9D24] hover:text-[#FF7A00] hover:underline cursor-pointer uppercase font-space"
            >
              {t('auth.have_account')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className="font-black text-[#FF9D24] hover:text-[#FF7A00] hover:underline cursor-pointer uppercase font-space"
            >
              {t('auth.no_account')}
            </button>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};
