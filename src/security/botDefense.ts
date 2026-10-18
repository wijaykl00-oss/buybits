import { BotDetectionResult } from './types';

/**
 * Advanced Headless Browser & Scraper Bot Detection
 * Detects automated agents like Puppeteer, Playwright, Selenium, and CLI scrapers.
 */
export function detectBotEnvironment(): BotDetectionResult {
  if (typeof window === 'undefined') {
    return { isBot: false };
  }

  const ua = navigator.userAgent || '';
  const knownBotSignatures = [
    'HeadlessChrome',
    'Puppeteer',
    'Playwright',
    'Selenium',
    'PhantomJS',
    'Wget',
    'Scrapy',
    'Python-urllib',
    'aiohttp',
    'httpx',
    'node-fetch',
    'Go-http-client',
    'Java/',
    'libwww-perl',
  ];

  // 1. Check User Agent
  for (const sig of knownBotSignatures) {
    if (ua.toLowerCase().includes(sig.toLowerCase())) {
      return {
        isBot: true,
        reason: `Automated signature detected: ${sig}`,
        userAgent: ua,
      };
    }
  }

  // 2. Check navigator.webdriver (Standard automation flag)
  if (navigator.webdriver === true) {
    return {
      isBot: true,
      reason: 'Automated controller (navigator.webdriver) is active',
      userAgent: ua,
    };
  }

  // 3. Check Headless Chrome specific properties
  const win = window as any;
  if (
    win.__nightmare ||
    win.callPhantom ||
    win._phantom ||
    win.__selenium_evaluate ||
    win.__webdriver_evaluate ||
    win.__driver_evaluate ||
    win.domAutomation ||
    win.domAutomationController ||
    win.Cypress
  ) {
    return {
      isBot: true,
      reason: 'Known automation runtime hooks identified in global window object',
      userAgent: ua,
    };
  }

  // 4. Missing browser language inconsistency in desktop headless
  if (!navigator.languages || navigator.languages.length === 0) {
    // If not mobile and completely missing languages, high indicator of headless
    if (navigator.userAgent.includes('Chrome') && !('ontouchstart' in window)) {
      return {
        isBot: true,
        reason: 'Abnormal headless browser signature (empty navigator.languages)',
        userAgent: ua,
      };
    }
  }

  return { isBot: false };
}
