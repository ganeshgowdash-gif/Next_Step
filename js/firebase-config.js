/**
 * Next Step Karnataka (ಮುಂದಿನ ಹೆಜ್ಜೆ)
 * Firebase Authentication & Cloud Firestore Configuration
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com and create a free project: "next-step-karnataka"
 * 2. Click "Add web app" (</> icon) and register your app.
 * 3. Copy the firebaseConfig object properties and paste them below.
 * 4. Enable Authentication -> Sign-in method:
 *    - Enable "Phone" (SMS)
 *    - Enable "Email/Password"
 * 5. Enable Firestore Database in "test mode" or apply the security rules in README.md.
 * 
 * NOTE ON SECURITY:
 * Firebase Web Config parameters (apiKey, projectId, appId, etc.) are public client identifiers.
 * They are safe to expose in client code because access is secured via Firebase Authentication
 * and Firestore Security Rules. NEVER put your Firebase Admin Service Account Private Key here!
 */

window.FIREBASE_CONFIG = {
  // Replace these placeholder strings with your actual Firebase project credentials:
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "next-step-karnataka.firebaseapp.com",
  projectId: "next-step-karnataka",
  storageBucket: "next-step-karnataka.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

// Check if credentials are placeholders or active
window.isFirebaseConfigured = function() {
  return window.FIREBASE_CONFIG && 
         window.FIREBASE_CONFIG.apiKey && 
         !window.FIREBASE_CONFIG.apiKey.startsWith("YOUR_FIREBASE");
};
