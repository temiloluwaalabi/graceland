// types/charmbot.d.ts
interface CharmbotConfig {
  domain?: string;
  theme?: string;
  description?: string;
  introduction?: string;
  info?: string;
}

declare global {
  interface Window {
    charmbot: CharmbotConfig;
  }
}

export {};
