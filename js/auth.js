/**
 * Next Step Karnataka - Authentication & User Profile Service
 * 
 * Supports:
 * 1. Phone Number + SMS OTP (+91 Indian numbers, 10-digit validation, 30s resend timer)
 * 2. Email + Password (at least 8 chars, format validation, password reset)
 * 3. Session persistence across page refreshes
 * 4. User Profile & Shortlist storage via Cloud Firestore (or local persistence fallback)
 * 5. Automatic session result merging when logging in after taking Step 1-3
 */

(function(window) {
  'use strict';

  let firebaseAuth = null;
  let firestoreDb = null;
  let currentUser = null;
  let userProfile = null;
  let confirmationResult = null;
  let recaptchaVerifier = null;
  let isDevMode = false;

  const MOCK_STORAGE_KEY = 'nextstep_user_session';
  const PROFILE_STORAGE_KEY = 'nextstep_user_profile';

  const AuthService = {
    /**
     * Initialize Auth Service
     */
    init: function() {
      if (window.isFirebaseConfigured && window.isFirebaseConfigured() && typeof firebase !== 'undefined') {
        try {
          if (!firebase.apps || !firebase.apps.length) {
            firebase.initializeApp(window.FIREBASE_CONFIG);
          }
          firebaseAuth = firebase.auth();
          firestoreDb = firebase.firestore();

          // Listen for Firebase auth state changes
          firebaseAuth.onAuthStateChanged(async (user) => {
            if (user) {
              currentUser = user;
              await this.loadUserProfile(user.uid);
              this.mergeSessionAnswers();
            } else {
              currentUser = null;
              userProfile = null;
            }
            this.notifyStateChanged();
          });
          return;
        } catch (e) {
          console.warn('[AuthService] Firebase init failed, falling back to local mode:', e);
        }
      }

      // Fallback to Development / Offline Mode
      isDevMode = true;
      const cached = localStorage.getItem(MOCK_STORAGE_KEY);
      if (cached) {
        try {
          currentUser = JSON.parse(cached);
          const cachedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);
          userProfile = cachedProfile ? JSON.parse(cachedProfile) : this.createDefaultProfile(currentUser);
        } catch (e) {
          currentUser = null;
          userProfile = null;
        }
      }
      this.notifyStateChanged();
    },

    /**
     * Check if running in development mode (keys not yet configured)
     */
    isDevMode: function() {
      return isDevMode;
    },

    /**
     * Check if currently authenticated
     */
    isLoggedIn: function() {
      return currentUser !== null;
    },

    /**
     * Get active user object
     */
    getCurrentUser: function() {
      return currentUser;
    },

    /**
     * Get active user profile
     */
    getUserProfile: function() {
      return userProfile || (currentUser ? this.createDefaultProfile(currentUser) : null);
    },

    /**
     * Notify listeners of auth changes
     */
    notifyStateChanged: function() {
      window.dispatchEvent(new CustomEvent('nextstep:auth-changed', {
        detail: {
          isLoggedIn: this.isLoggedIn(),
          user: currentUser,
          profile: userProfile
        }
      }));
    },

    /**
     * Default user profile schema
     */
    createDefaultProfile: function(user) {
      return {
        uid: user.uid,
        name: user.displayName || (user.phoneNumber ? 'Student ' + user.phoneNumber.slice(-4) : (user.email ? user.email.split('@')[0] : 'Karnataka Student')),
        phone: user.phoneNumber || '',
        email: user.email || '',
        authProvider: user.phoneNumber ? 'phone' : 'email',
        level: localStorage.getItem('nextstep_user_level') || 'after10',
        stream: localStorage.getItem('nextstep_user_stream') || 'science',
        combination: localStorage.getItem('nextstep_user_combination') || 'PCMB',
        hasMaths: localStorage.getItem('nextstep_user_has_maths') !== 'false',
        hasBiology: localStorage.getItem('nextstep_user_has_biology') !== 'false',
        district: 'Bengaluru Urban',
        taluk: 'Bengaluru North',
        pincode: '560001',
        language: localStorage.getItem('nextstep_lang') || 'kn',
        savedInterests: [],
        savedCourses: [],
        savedColleges: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    },

    /**
     * Load user profile from Firestore or local storage
     */
    loadUserProfile: async function(uid) {
      if (firestoreDb && !isDevMode) {
        try {
          const docRef = firestoreDb.collection('users').doc(uid);
          const doc = await docRef.get();
          if (doc.exists) {
            userProfile = doc.data();
          } else {
            userProfile = this.createDefaultProfile(currentUser);
            await docRef.set(userProfile);
          }
          return userProfile;
        } catch (e) {
          console.warn('[AuthService] Error fetching Firestore profile:', e);
        }
      }

      // Local fallback
      const cached = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (cached) {
        try {
          userProfile = JSON.parse(cached);
        } catch (e) {
          userProfile = this.createDefaultProfile(currentUser);
        }
      } else {
        userProfile = this.createDefaultProfile(currentUser);
      }
      return userProfile;
    },

    /**
     * Save/Update user profile
     */
    updateUserProfile: async function(updatedFields) {
      if (!currentUser) return null;
      userProfile = {
        ...(userProfile || this.createDefaultProfile(currentUser)),
        ...updatedFields,
        updatedAt: new Date().toISOString()
      };

      if (firestoreDb && !isDevMode) {
        try {
          await firestoreDb.collection('users').doc(currentUser.uid).set(userProfile, { merge: true });
        } catch (e) {
          console.error('[AuthService] Firestore update error:', e);
        }
      }

      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(userProfile));
      this.notifyStateChanged();
      return userProfile;
    },

    /**
     * Merge temporary session results into logged-in user profile
     */
    mergeSessionAnswers: async function() {
      try {
        const sessionAnswersStr = sessionStorage.getItem('nextstep_session_answers');
        if (!sessionAnswersStr) return;
        const answers = JSON.parse(sessionAnswersStr);
        const updates = {};

        if (answers.level) updates.level = answers.level;
        if (answers.stream) updates.stream = answers.stream;
        if (answers.combination) updates.combination = answers.combination;
        if (typeof answers.hasMaths === 'boolean') updates.hasMaths = answers.hasMaths;
        if (typeof answers.hasBiology === 'boolean') updates.hasBiology = answers.hasBiology;
        if (Array.isArray(answers.interests) && answers.interests.length > 0) {
          updates.savedInterests = Array.from(new Set([...(userProfile?.savedInterests || []), ...answers.interests]));
        }
        if (Array.isArray(answers.savedCourses) && answers.savedCourses.length > 0) {
          updates.savedCourses = answers.savedCourses;
        }

        if (Object.keys(updates).length > 0) {
          await this.updateUserProfile(updates);
          sessionStorage.removeItem('nextstep_session_answers');
        }
      } catch (e) {
        console.warn('[AuthService] Error merging session answers:', e);
      }
    },

    /**
     * Send Phone SMS OTP (+91 10-digit validation)
     */
    sendPhoneOtp: async function(rawPhone, recaptchaContainerId) {
      const cleaned = (rawPhone || '').replace(/\D/g, '');
      const tenDigits = cleaned.length > 10 ? cleaned.slice(-10) : cleaned;

      // Validate Indian 10-digit mobile number format (starts with 6, 7, 8, or 9)
      if (!/^[6-9]\d{9}$/.test(tenDigits)) {
        throw new Error('INVALID_PHONE_FORMAT');
      }

      const fullE164 = '+91' + tenDigits;

      if (isDevMode || !firebaseAuth) {
        // Dev fallback simulation
        confirmationResult = {
          verificationId: 'dev_verification_' + Date.now(),
          phone: fullE164,
          confirm: async (code) => {
            if (code === '123456' || code.length === 6) {
              const mockUser = {
                uid: 'dev_user_' + tenDigits,
                phoneNumber: fullE164,
                displayName: 'Student (+91 ' + tenDigits.slice(0, 5) + ' ' + tenDigits.slice(5) + ')'
              };
              currentUser = mockUser;
              userProfile = AuthService.createDefaultProfile(mockUser);
              localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(mockUser));
              localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(userProfile));
              AuthService.mergeSessionAnswers();
              AuthService.notifyStateChanged();
              return { user: mockUser };
            } else {
              const err = new Error('WRONG_OTP');
              err.code = 'auth/invalid-verification-code';
              throw err;
            }
          }
        };
        return { success: true, phone: fullE164, devMode: true };
      }

      // Real Firebase Phone Auth
      try {
        if (!recaptchaVerifier) {
          recaptchaVerifier = new firebase.auth.RecaptchaVerifier(recaptchaContainerId, {
            size: 'invisible',
            callback: () => {
              // reCAPTCHA solved
            }
          });
        }

        confirmationResult = await firebaseAuth.signInWithPhoneNumber(fullE164, recaptchaVerifier);
        return { success: true, phone: fullE164, devMode: false };
      } catch (err) {
        console.error('[AuthService] Firebase Phone Auth Error:', err);
        if (recaptchaVerifier) {
          try { recaptchaVerifier.render().then(widgetId => grecaptcha.reset(widgetId)); } catch(e){}
        }
        if (err.code === 'auth/invalid-phone-number') throw new Error('INVALID_PHONE_FORMAT');
        if (err.code === 'auth/too-many-requests') throw new Error('TOO_MANY_ATTEMPTS');
        if (err.code === 'auth/quota-exceeded') throw new Error('QUOTA_EXCEEDED');
        throw err;
      }
    },

    /**
     * Verify Phone OTP Code
     */
    verifyPhoneOtp: async function(otpCode) {
      const code = (otpCode || '').trim();
      if (!/^\d{6}$/.test(code)) {
        throw new Error('INVALID_OTP_FORMAT');
      }

      if (!confirmationResult) {
        throw new Error('OTP_EXPIRED');
      }

      try {
        const result = await confirmationResult.confirm(code);
        if (result && result.user) {
          currentUser = result.user;
          await this.loadUserProfile(currentUser.uid);
          await this.mergeSessionAnswers();
          this.notifyStateChanged();
          return { success: true, user: currentUser };
        }
        throw new Error('WRONG_OTP');
      } catch (err) {
        console.error('[AuthService] Verify OTP error:', err);
        if (err.code === 'auth/invalid-verification-code' || err.message === 'WRONG_OTP') {
          throw new Error('WRONG_OTP');
        }
        if (err.code === 'auth/code-expired') {
          throw new Error('OTP_EXPIRED');
        }
        if (err.code === 'auth/too-many-requests') {
          throw new Error('TOO_MANY_ATTEMPTS');
        }
        throw err;
      }
    },

    /**
     * Sign Up with Email and Password
     */
    signUpWithEmail: async function(email, password, fullName) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('INVALID_EMAIL');
      }
      if (!password || password.length < 8) {
        throw new Error('PASSWORD_TOO_SHORT');
      }

      if (isDevMode || !firebaseAuth) {
        const mockUser = {
          uid: 'dev_email_' + btoa(email).replace(/=/g, ''),
          email: email,
          displayName: fullName || email.split('@')[0]
        };
        currentUser = mockUser;
        userProfile = this.createDefaultProfile(mockUser);
        if (fullName) userProfile.name = fullName;
        localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(mockUser));
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(userProfile));
        await this.mergeSessionAnswers();
        this.notifyStateChanged();
        return { success: true, user: mockUser };
      }

      try {
        const cred = await firebaseAuth.createUserWithEmailAndPassword(email, password);
        if (fullName && cred.user) {
          await cred.user.updateProfile({ displayName: fullName });
        }
        currentUser = cred.user;
        userProfile = this.createDefaultProfile(currentUser);
        if (fullName) userProfile.name = fullName;
        if (firestoreDb) {
          await firestoreDb.collection('users').doc(currentUser.uid).set(userProfile);
        }
        await this.mergeSessionAnswers();
        this.notifyStateChanged();
        return { success: true, user: currentUser };
      } catch (err) {
        console.error('[AuthService] Email Sign Up error:', err);
        if (err.code === 'auth/email-already-in-use') throw new Error('EMAIL_EXISTS');
        if (err.code === 'auth/invalid-email') throw new Error('INVALID_EMAIL');
        if (err.code === 'auth/weak-password') throw new Error('PASSWORD_TOO_SHORT');
        throw err;
      }
    },

    /**
     * Sign In with Email and Password
     */
    signInWithEmail: async function(email, password) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('INVALID_EMAIL');
      }
      if (!password) {
        throw new Error('PASSWORD_REQUIRED');
      }

      if (isDevMode || !firebaseAuth) {
        const mockUser = {
          uid: 'dev_email_' + btoa(email).replace(/=/g, ''),
          email: email,
          displayName: email.split('@')[0]
        };
        currentUser = mockUser;
        userProfile = this.createDefaultProfile(mockUser);
        localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(mockUser));
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(userProfile));
        await this.mergeSessionAnswers();
        this.notifyStateChanged();
        return { success: true, user: mockUser };
      }

      try {
        const cred = await firebaseAuth.signInWithEmailAndPassword(email, password);
        currentUser = cred.user;
        await this.loadUserProfile(currentUser.uid);
        await this.mergeSessionAnswers();
        this.notifyStateChanged();
        return { success: true, user: currentUser };
      } catch (err) {
        console.error('[AuthService] Email Sign In error:', err);
        if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
          throw new Error('INVALID_CREDENTIALS');
        }
        if (err.code === 'auth/too-many-requests') throw new Error('TOO_MANY_ATTEMPTS');
        throw err;
      }
    },

    /**
     * Send Password Reset Email
     */
    sendPasswordReset: async function(email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('INVALID_EMAIL');
      }

      if (isDevMode || !firebaseAuth) {
        return { success: true, devMode: true };
      }

      try {
        await firebaseAuth.sendPasswordResetEmail(email);
        return { success: true };
      } catch (err) {
        console.error('[AuthService] Password Reset error:', err);
        if (err.code === 'auth/user-not-found') throw new Error('USER_NOT_FOUND');
        throw err;
      }
    },

    /**
     * Logout
     */
    logout: async function() {
      if (firebaseAuth && !isDevMode) {
        try {
          await firebaseAuth.signOut();
        } catch (e) {
          console.warn('[AuthService] Firebase signOut error:', e);
        }
      }
      currentUser = null;
      userProfile = null;
      localStorage.removeItem(MOCK_STORAGE_KEY);
      localStorage.removeItem(PROFILE_STORAGE_KEY);
      this.notifyStateChanged();
      return true;
    },

    /**
     * Shortlist / Bookmark a college
     */
    toggleCollegeBookmark: async function(collegeId) {
      if (!collegeId) return false;
      let profile = this.getUserProfile();
      if (!profile) {
        // If not logged in, maintain in localStorage
        const stored = JSON.parse(localStorage.getItem('nextstep_guest_colleges') || '[]');
        const idx = stored.indexOf(collegeId);
        if (idx >= 0) {
          stored.splice(idx, 1);
        } else {
          stored.push(collegeId);
        }
        localStorage.setItem('nextstep_guest_colleges', JSON.stringify(stored));
        return idx < 0;
      }

      const list = profile.savedColleges || [];
      const idx = list.indexOf(collegeId);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(collegeId);
      }
      await this.updateUserProfile({ savedColleges: list });
      return idx < 0;
    },

    /**
     * Check if a college is shortlisted
     */
    isCollegeBookmarked: function(collegeId) {
      if (this.isLoggedIn()) {
        const list = userProfile?.savedColleges || [];
        return list.includes(collegeId);
      }
      const stored = JSON.parse(localStorage.getItem('nextstep_guest_colleges') || '[]');
      return stored.includes(collegeId);
    },

    /**
     * Save Step 3 results permanently to user profile
     */
    saveRecommendedCourses: async function(courseIds) {
      if (!Array.isArray(courseIds)) return;
      if (this.isLoggedIn()) {
        await this.updateUserProfile({ savedCourses: courseIds });
      } else {
        // Save in session until login
        const existing = JSON.parse(sessionStorage.getItem('nextstep_session_answers') || '{}');
        existing.savedCourses = courseIds;
        sessionStorage.setItem('nextstep_session_answers', JSON.stringify(existing));
      }
    }
  };

  window.AuthService = AuthService;

  // Initialize once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => AuthService.init());
  } else {
    AuthService.init();
  }
})(window);
