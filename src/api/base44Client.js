import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68a7e1936c9370e1d35817b9", 
  requiresAuth: true // Ensure authentication is required for all operations
});
