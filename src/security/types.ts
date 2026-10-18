export type BlackoutReason = 
  | 'focus_loss' 
  | 'keyboard_screenshot' 
  | 'devtools_attempt' 
  | 'bot_detected' 
  | null;

export interface SecurityState {
  isBlackout: boolean;
  reason: BlackoutReason;
  warningMessage: string;
}

export interface BotDetectionResult {
  isBot: boolean;
  reason?: string;
  userAgent?: string;
}
