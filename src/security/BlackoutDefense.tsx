import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ShieldAlert, EyeOff, Lock } from 'lucide-react';
import { detectBotEnvironment } from './botDefense';

interface BlackoutDefenseProps {
  securedContentSelector?: string;
  onSecurityAlert?: (message: string) => void;
}

export const BlackoutDefense: React.FC<BlackoutDefenseProps> = ({
  securedContentSelector = '#secured-content',
}) => {
  const [isBlackout, setIsBlackout] = useState(false);
  const [warningMessage, setWarningMessage] = useState(
    'Tampilan Dilindungi: Layar digelapkan demi keamanan aset resmi. Kembalikan fokus kursor ke jendela ini untuk melihat konten.'
  );
  const [isBotBlocked, setIsBotBlocked] = useState(false);
  const [botReason, setBotReason] = useState<string>('');

  const blackoutTimeoutRef = useRef<number | null>(null);
  const isPrintScreenLockedRef = useRef(false);

  // Synchronize CSS class & visibility on secured container
  const updateSecuredContentVisibility = useCallback(
    (blackoutActive: boolean) => {
      const container = document.querySelector(securedContentSelector) as HTMLElement | null;
      if (container) {
        if (blackoutActive) {
          container.classList.add('blackout-active');
        } else {
          container.classList.remove('blackout-active');
        }
      }
    },
    [securedContentSelector]
  );

  const activateBlackout = useCallback(
    (message: string, durationMs?: number) => {
      setWarningMessage(message);
      setIsBlackout(true);
      updateSecuredContentVisibility(true);

      if (durationMs) {
        if (blackoutTimeoutRef.current) {
          window.clearTimeout(blackoutTimeoutRef.current);
        }
        isPrintScreenLockedRef.current = true;
        blackoutTimeoutRef.current = window.setTimeout(() => {
          isPrintScreenLockedRef.current = false;
          // Only release if the document is actually focused now
          if (document.hasFocus() && !document.hidden) {
            setIsBlackout(false);
            updateSecuredContentVisibility(false);
          }
        }, durationMs);
      }
    },
    [updateSecuredContentVisibility]
  );

  const deactivateBlackout = useCallback(() => {
    // If locked by a PrintScreen or keyboard capture timer, do not unlock early
    if (isPrintScreenLockedRef.current) {
      return;
    }
    setIsBlackout(false);
    updateSecuredContentVisibility(false);
  }, [updateSecuredContentVisibility]);

  useEffect(() => {
    // 1. Initial Headless Browser & Bot Check
    const botCheck = detectBotEnvironment();
    if (botCheck.isBot) {
      setIsBotBlocked(true);
      setBotReason(botCheck.reason || 'Automated Scraper Bot Detected');
      activateBlackout(
        'AKSES DITOLAK: Lingkungan browser otomatis / bot scraper terdeteksi. Akses ditolak sesuai kebijakan keamanan Buybits Official.'
      );
      return;
    }

    // 2. Focus & Visibility Loss Listeners (Laptop Snipping tool, Alt-Tab, Mobile app switcher/notification drawer)
    const handleWindowBlur = () => {
      activateBlackout(
        'Tampilan Dilindungi: Layar digelapkan demi keamanan aset resmi. Kembalikan fokus kursor ke jendela ini untuk melihat konten.'
      );
    };

    const handleWindowFocus = () => {
      // Small debounce to allow OS screenshot tool to clear its buffer
      window.setTimeout(() => {
        deactivateBlackout();
      }, 150);
    };

    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState !== 'visible') {
        activateBlackout(
          'Tampilan Dilindungi: Layar digelapkan demi keamanan aset resmi. Kembalikan fokus kursor ke jendela ini untuk melihat konten.'
        );
      } else {
        window.setTimeout(() => {
          deactivateBlackout();
        }, 150);
      }
    };

    // 3. Screenshot Key Detection (PrintScreen, Win+Shift+S, Cmd+Shift+3/4/5)
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      const code = e.code;
      const isShift = e.shiftKey;
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      const isAlt = e.altKey;

      // PrintScreen key (any modifier or stand-alone)
      if (key === 'PrintScreen' || code === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        // Immediately trigger 4-second pitch-black screen
        activateBlackout(
          'Tangkapan Layar Diblokir: Fitur screenshot dinonaktifkan untuk melindungi hak cipta dan aset resmi buybitsofficial.',
          4000
        );

        // Attempt to sanitize/taint clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(
              'Aset buybitsofficial dilindungi secara hukum. Tangkapan layar dinonaktifkan demi perlindungan hak cipta.'
            )
            .catch(() => {});
        }
        return false;
      }

      // Windows Snipping Tool: Win + Shift + S or Alt + Shift + S
      if (isShift && (isCtrlOrMeta || isAlt) && (key.toLowerCase() === 's' || code === 'KeyS')) {
        activateBlackout(
          'Tangkapan Layar Diblokir: Fitur screenshot dinonaktifkan demi keamanan aset resmi.',
          4000
        );
      }

      // macOS Screenshot shortcuts: Cmd + Shift + 3 / 4 / 5
      if (isCtrlOrMeta && isShift && ['3', '4', '5'].includes(key)) {
        e.preventDefault();
        activateBlackout(
          'Tangkapan Layar Diblokir: Fitur screenshot dinonaktifkan demi keamanan aset resmi.',
          4000
        );
        return false;
      }

      // 4. Block Developer Tools & Source Inspection Shortcuts
      // F12
      if (key === 'F12' || code === 'F12') {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout(
          'Akses Dibatasi: Fitur Developer Tools dinonaktifkan demi integritas sistem.',
          2500
        );
        return false;
      }

      // Ctrl+Shift+I / Cmd+Option+I (Inspect Element)
      // Ctrl+Shift+J / Cmd+Option+J (Console)
      // Ctrl+Shift+C / Cmd+Option+C (Element Picker)
      if (
        (isCtrlOrMeta && isShift && ['I', 'i', 'J', 'j', 'C', 'c'].includes(key)) ||
        (isCtrlOrMeta && isAlt && ['I', 'i', 'J', 'j', 'C', 'c'].includes(key))
      ) {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout(
          'Akses Dibatasi: Inspeksi elemen dinonaktifkan demi keamanan aset resmi.',
          2500
        );
        return false;
      }

      // Ctrl+U / Cmd+Option+U (View Page Source)
      if (isCtrlOrMeta && (key.toLowerCase() === 'u' || code === 'KeyU')) {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout('Akses Dibatasi: Akses kode sumber dinonaktifkan.', 2500);
        return false;
      }

      // Ctrl+S / Cmd+S (Save Webpage)
      if (isCtrlOrMeta && (key.toLowerCase() === 's' || code === 'KeyS') && !isShift) {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout('Akses Dibatasi: Penyimpanan halaman web dinonaktifkan.', 2000);
        return false;
      }

      // Ctrl+P / Cmd+P (Print Page)
      if (isCtrlOrMeta && (key.toLowerCase() === 'p' || code === 'KeyP')) {
        e.preventDefault();
        e.stopPropagation();
        activateBlackout(
          'Akses Ditolak: Pencetakan dan ekspor PDF dinonaktifkan demi perlindungan hak cipta.',
          3500
        );
        return false;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        activateBlackout(
          'Tangkapan Layar Diblokir: Fitur screenshot dinonaktifkan untuk melindungi hak cipta dan aset resmi buybitsofficial.',
          4000
        );
      }
    };

    // 5. Disable Right Click (Context Menu)
    const handleContextMenu = (e: MouseEvent) => {
      // Allow context menu only inside designated developer debug areas if explicitly marked
      const target = e.target as HTMLElement | null;
      if (target?.closest('.allow-context-menu')) {
        return;
      }
      e.preventDefault();
    };

    // 6. Disable Drag and Drop for images and links
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'IMG' ||
        target?.tagName === 'A' ||
        target?.closest('img') ||
        target?.closest('.prevent-drag')
      ) {
        e.preventDefault();
      }
    };

    // 7. Clipboard copy filter: prevent mass copying of entire pages
    const handleCopy = (e: ClipboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl?.tagName === 'INPUT' ||
        activeEl?.tagName === 'TEXTAREA' ||
        (activeEl as HTMLElement)?.isContentEditable;
      const target = e.target as HTMLElement | null;
      const isAllowed = isInput || target?.closest('.allow-select');

      if (!isAllowed) {
        // Clear or sanitize copied text
        if (e.clipboardData) {
          e.clipboardData.setData(
            'text/plain',
            'Konten buybitsofficial dilindungi secara hukum. Penyalinan massal dilarang.'
          );
          e.preventDefault();
        }
      }
    };

    // Register listeners
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('copy', handleCopy, true);

    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('copy', handleCopy, true);
      if (blackoutTimeoutRef.current) {
        window.clearTimeout(blackoutTimeoutRef.current);
      }
    };
  }, [activateBlackout, deactivateBlackout]);

  // If Bot environment detected, render permanent 403 Forbidden screen
  if (isBotBlocked) {
    return (
      <div
        id="bot-defense-blocker"
        className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center p-6 text-center"
        style={{ zIndex: 2147483647 }}
      >
        <div className="max-w-md bg-neutral-900 border border-red-900/60 rounded-3xl p-8 shadow-2xl space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-red-950/80 border border-red-700/50 flex items-center justify-center mx-auto text-red-500">
            <Lock className="w-8 h-8 stroke-[2.5]" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-red-500 uppercase font-mono">
            403 • ACCESS FORBIDDEN
          </h1>
          <p className="text-sm text-neutral-300 leading-relaxed font-sans">
            Sistem mendeteksi lingkungan otomatis (Headless Browser / Bot Scraper). Akses ke portal resmi Buybits diblokir demi keamanan infrastruktur.
          </p>
          <div className="bg-black/80 rounded-xl p-3 border border-neutral-800 text-[11px] font-mono text-neutral-500 text-left overflow-x-auto">
            <span>Detection: {botReason}</span>
          </div>
        </div>
      </div>
    );
  }

  // Blackout Curtain Overlay
  return (
    <div
      id="blackout-curtain"
      aria-hidden={!isBlackout}
      className={`fixed inset-0 flex flex-col items-center justify-center text-center p-6 transition-opacity duration-150 ${
        isBlackout
          ? 'opacity-100 pointer-events-auto visible'
          : 'opacity-0 pointer-events-none invisible'
      }`}
      style={{
        backgroundColor: '#000000',
        zIndex: 2147483647,
      }}
    >
      <div className="max-w-lg space-y-5 px-4 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center mx-auto text-neutral-600 shadow-inner">
          <EyeOff className="w-7 h-7 stroke-[2]" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-mono tracking-widest text-neutral-600 uppercase">
            BUYBITS OFFICIAL HARDENED DEFENSE
          </p>
          <p className="text-sm sm:text-base font-medium text-neutral-500 leading-relaxed tracking-wide max-w-md mx-auto">
            {warningMessage}
          </p>
        </div>

        <div className="pt-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-950 border border-neutral-800/80 text-[11px] font-mono text-neutral-600">
            <ShieldAlert className="w-3.5 h-3.5 text-neutral-600" />
            Anti-Clone Active
          </span>
        </div>
      </div>
    </div>
  );
};
