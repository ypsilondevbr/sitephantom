// ==============================
// Analytics: Google Analytics Stub
// ==============================

// Script stub to be loaded asynchronously in production

export const initGoogleAnalytics = () => {
  if (process.env.NODE_ENV !== 'production') return;
  // Initialize logic here
  console.log('Google Analytics initialized.');
};

export const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (process.env.NODE_ENV !== 'production') return;
  // Tracking logic here
  console.log(`Event tracked: ${eventName}`, params);
};
