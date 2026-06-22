// ==============================
// Monitoring: Sentry Stub
// ==============================

// Script stub for Sentry setup
export const initSentry = () => {
  if (process.env.NODE_ENV !== 'production') return;
  
  // Sentry init configuration
  console.log('Sentry initialized.');
};

export const captureError = (error: Error, extra?: Record<string, unknown>) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error('[DEV ERROR]:', error, extra);
    return;
  }
  // Sentry capture exception
};
