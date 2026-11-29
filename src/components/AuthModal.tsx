import React, { useState } from 'react';
import { X, ShieldCheck, Mail, Lock, User as UserIcon, Phone, Sparkles } from 'lucide-react';
import { User } from '../types';
import { useLanguage } from '../context/LanguageContext';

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
  const [showGooglePicker, setShowGooglePicker] = useState(false);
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

  const handleSelectGoogleAccount = (gName: string, gEmail: string, gAvatar: string) => {
    setIsLoading(true);
    setShowGooglePicker(false);
    setTimeout(() => {
      const googleUser: User = {
        id: `user-google-${Date.now()}`,
        name: gName,
        email: gEmail,
        phone: '081298765432',
        avatar: gAvatar,
        isVerifiedBuyer: true,
      };
      onLoginSuccess(googleUser);
      setIsLoading(false);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 animate-in fade-in duration-150">
      <div className="bg-[#FDFBF7] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-[8px_8px_0px_#090D16] border-2 border-[#090D16] relative font-space">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] text-[#090D16] hover:bg-[#DC2626] hover:text-white p-1.5 rounded-lg transition-all duration-150 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#DC2626] border-2 border-[#090D16] text-white flex items-center justify-center mx-auto mb-3 shadow-[3px_3px_0px_#090D16]">
            <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h3 className="text-xl font-black text-[#090D16] uppercase tracking-tight font-display">
            {isRegister ? t('auth.register_title') : t('auth.signin_title')}
          </h3>
          <p className="text-xs text-neutral-600 mt-1 max-w-xs mx-auto font-medium">
            {isRegister ? t('auth.register_subtitle') : t('auth.signin_subtitle')}
          </p>
        </div>

        {showGooglePicker ? (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="text-center pb-2 border-b-2 border-[#090D16]">
              <svg className="w-8 h-8 mx-auto mb-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <h4 className="text-base font-black text-[#090D16]">
                {{ id: 'Pilih Akun Google', en: 'Select Google Account', zh: '选择 Google 账号', ms: 'Pilih Akaun Google' }[language]}
              </h4>
              <p className="text-xs text-neutral-600 mt-0.5">
                {{ id: 'untuk melanjutkan ke', en: 'to continue to', zh: '以继续前往', ms: 'untuk meneruskan ke' }[language]}{' '}
                <span className="font-black text-[#DC2626]">BUYBITS.ID</span>
              </p>
            </div>

            <div className="space-y-2 py-2">
              <button
                type="button"
                onClick={() =>
                  handleSelectGoogleAccount(
                    'Bayu Saputra',
                    'bayu.saputra@gmail.com',
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
                  )
                }
                className="w-full flex items-center gap-3 p-3 rounded-xl border-2 border-[#090D16] bg-white shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all text-left group cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
                  alt="Bayu Saputra"
                  className="w-10 h-10 rounded-lg object-cover border-2 border-[#090D16] shadow-[1px_1px_0px_#090D16]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-[#090D16] group-hover:text-[#DC2626] transition-colors">
                    Bayu Saputra
                  </p>
                  <p className="text-[11px] text-neutral-500 truncate">
                    bayu.saputra@gmail.com
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleSelectGoogleAccount(
                    'Pengguna Google',
                    'user.google@gmail.com',
                    'https://api.dicebear.com/7.x/bottts/svg?seed=google'
                  )
                }
                className="text-xs font-black text-[#DC2626] hover:underline cursor-pointer block mt-2 text-center"
              >
                {{ id: 'Gunakan Akun Google Lain', en: 'Use Another Google Account', zh: '使用其他 Google 账号', ms: 'Guna Akaun Google Lain' }[language]}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Quick Google Login */}
            <button
              type="button"
              onClick={() => setShowGooglePicker(true)}
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl border-2 border-[#090D16] bg-white hover:bg-neutral-50 text-[#090D16] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-150 shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none mb-4 cursor-pointer"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{t('auth.google_login')}</span>
            </button>

            <div className="flex items-center my-4">
              <div className="flex-1 border-t-2 border-[#090D16]" />
              <span className="px-3 text-[10px] font-black text-neutral-500 uppercase">
                {t('auth.or')}
              </span>
              <div className="flex-1 border-t-2 border-[#090D16]" />
            </div>
          </>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {isRegister && (
            <div>
              <label className="block text-[11px] font-black text-[#090D16] uppercase mb-1">
                {t('auth.name_label')}
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rian Pratama"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border-2 border-[#090D16] rounded-xl text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black text-[#090D16] uppercase mb-1">
              {t('auth.email_label')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border-2 border-[#090D16] rounded-xl text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-[11px] font-black text-[#090D16] uppercase mb-1">
                {t('auth.phone_label')}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border-2 border-[#090D16] rounded-xl text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-black text-[#090D16] uppercase mb-1">
              {t('auth.password_label')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border-2 border-[#090D16] rounded-xl text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-black uppercase tracking-wider transition-all duration-150 mt-4 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_#090D16] flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>{isRegister ? t('auth.register_btn') : t('auth.signin_btn')}</span>
              </>
            )}
          </button>
        </form>

        {/* Switch between Login and Register */}
        <div className="text-center mt-5 pt-4 border-t-2 border-[#090D16] text-xs text-neutral-700">
          {isRegister ? (
            <button
              type="button"
              onClick={() => setIsRegister(false)}
              className="font-black text-[#DC2626] hover:underline cursor-pointer uppercase font-space"
            >
              {t('auth.have_account')}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsRegister(true)}
              className="font-black text-[#DC2626] hover:underline cursor-pointer uppercase font-space"
            >
              {t('auth.no_account')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
