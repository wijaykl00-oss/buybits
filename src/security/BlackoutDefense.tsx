import React, { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { detectBotEnvironment } from './botDefense';

interface BlackoutDefenseProps {
  securedContentSelector?: string;
  onSecurityAlert?: (message: string) => void;
}

export const BlackoutDefense: React.FC<BlackoutDefenseProps> = () => {
  const [isBotBlocked, setIsBotBlocked] = useState(false);
  const [botReason, setBotReason] = useState<string>('');

  useEffect(() => {
    // 1. Initial Headless Browser & Bot Check
    const botCheck = detectBotEnvironment();
    if (botCheck.isBot) {
      setIsBotBlocked(true);
      setBotReason(botCheck.reason || 'Automated Scraper Bot Detected');
      return;
    }

    // 2. Block Developer Tools & Source Inspection Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      const code = e.code;
      const isShift = e.shiftKey;
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      const isAlt = e.altKey;

      // F12
      if (key === 'F12' || code === 'F12') {
        e.preventDefault();
        e.stopPropagation();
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
        return false;
      }

      // Ctrl+U / Cmd+Option+U (View Page Source)
      if (isCtrlOrMeta && (key.toLowerCase() === 'u' || code === 'KeyU')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+S / Cmd+S (Save Webpage)
      if (isCtrlOrMeta && (key.toLowerCase() === 's' || code === 'KeyS') && !isShift) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+P / Cmd+P (Print Page)
      if (isCtrlOrMeta && (key.toLowerCase() === 'p' || code === 'KeyP')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // 3. Disable Right Click (Context Menu)
    const handleContextMenu = (e: MouseEvent) => {
      // Allow context menu only inside designated developer debug areas if explicitly marked
      const target = e.target as HTMLElement | null;
      if (target?.closest('.allow-context-menu')) {
        return;
      }
      e.preventDefault();
    };

    // 4. Disable Drag and Drop for images and links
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

    // 5. Clipboard copy filter: prevent mass copying of entire pages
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
    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('copy', handleCopy, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('copy', handleCopy, true);
    };
  }, []);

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

  return null;
};
