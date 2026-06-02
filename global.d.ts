interface PendoInitializeOptions {
  visitor: { id: string; [key: string]: unknown };
  account?: { id: string; [key: string]: unknown };
}

declare var pendo: {
  initialize(options: PendoInitializeOptions): void;
  identify(options: Partial<PendoInitializeOptions>): void;
  updateOptions(options: Partial<PendoInitializeOptions>): void;
  track(event: string, properties?: Record<string, unknown>): void;
  pageLoad(url?: string): void;
  clearSession(): void;
};
