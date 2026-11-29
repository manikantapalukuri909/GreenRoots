import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  ADMIN_EMAILS,
  auth,
  db,
  googleProvider,
  isFirebaseConfigured,
} from '../firebase/config';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

const DEMO_USER_STORAGE_KEY = 'greenroots_demo_user';
const DEMO_USERS_DB_KEY = 'greenroots_demo_accounts';

function readDemoAccounts() {
  try {
    const raw = localStorage.getItem(DEMO_USERS_DB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeDemoAccounts(accounts) {
  try {
    localStorage.setItem(DEMO_USERS_DB_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota issues
  }
}

export function AuthProvider({ children }) {
  const { showToast } = useToast();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('signin');

  const isDemoMode = !isFirebaseConfigured || !auth;

  useEffect(() => {
    if (isDemoMode) {
      try {
        const stored = localStorage.getItem(DEMO_USER_STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        }
      } catch {
        setUser(null);
      }
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      let role = ADMIN_EMAILS.includes(
        (firebaseUser.email || '').toLowerCase()
      )
        ? 'admin'
        : 'customer';

      if (db) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          if (snap.exists() && snap.data()?.role) {
            role = snap.data().role;
          } else {
            await setDoc(
              userRef,
              {
                name: firebaseUser.displayName || 'Plant Lover',
                email: firebaseUser.email,
                role,
                createdAt: new Date().toISOString(),
              },
              { merge: true }
            );
          }
        } catch (err) {
          console.warn('Could not sync user profile from Firestore:', err);
        }
      }

      setUser({
        uid: firebaseUser.uid,
        name:
          firebaseUser.displayName ||
          firebaseUser.email?.split('@')[0] ||
          'Plant Lover',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL || null,
        role,
      });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [isDemoMode]);

  const persistDemoUser = (demoUser) => {
    setUser(demoUser);
    try {
      if (demoUser) {
        localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(demoUser));
      } else {
        localStorage.removeItem(DEMO_USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage error
    }
  };

  const openAuthModal = (tab = 'signin') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const signUpWithEmail = async (name, email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim() || cleanEmail.split('@')[0];

    if (isDemoMode) {
      const accounts = readDemoAccounts();
      if (accounts.some((acc) => acc.email === cleanEmail)) {
        throw new Error('An account with this email already exists.');
      }
      const newAccount = {
        uid: `demo-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        password,
        role: ADMIN_EMAILS.includes(cleanEmail) ? 'admin' : 'customer',
      };
      writeDemoAccounts([...accounts, newAccount]);
      const sessionUser = {
        uid: newAccount.uid,
        name: newAccount.name,
        email: newAccount.email,
        role: newAccount.role,
      };
      persistDemoUser(sessionUser);
      showToast(`Welcome to GreenRoots, ${cleanName}!`);
      closeAuthModal();
      return sessionUser;
    }

    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    await updateProfile(cred.user, { displayName: cleanName });
    const role = ADMIN_EMAILS.includes(cleanEmail) ? 'admin' : 'customer';
    if (db) {
      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          name: cleanName,
          email: cleanEmail,
          role,
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Profile save skipped:', err);
      }
    }
    showToast(`Welcome to GreenRoots, ${cleanName}!`);
    closeAuthModal();
    return cred.user;
  };

  const signInWithEmail = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    if (isDemoMode) {
      const accounts = readDemoAccounts();
      const existing = accounts.find((acc) => acc.email === cleanEmail);
      if (existing && existing.password !== password) {
        throw new Error('Incorrect password for this demo account.');
      }
      const sessionUser = existing
        ? {
            uid: existing.uid,
            name: existing.name,
            email: existing.email,
            role: existing.role,
          }
        : {
            uid: `demo-${cleanEmail.replace(/[^a-z0-9]/g, '')}`,
            name: cleanEmail.split('@')[0],
            email: cleanEmail,
            role: ADMIN_EMAILS.includes(cleanEmail) ? 'admin' : 'customer',
          };
      persistDemoUser(sessionUser);
      showToast(`Signed in as ${sessionUser.name}`);
      closeAuthModal();
      return sessionUser;
    }

    const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
    showToast(
      `Welcome back, ${cred.user.displayName || cleanEmail.split('@')[0]}!`
    );
    closeAuthModal();
    return cred.user;
  };

  const signInWithGoogle = async () => {
    if (isDemoMode) {
      const demoGoogleUser = {
        uid: 'demo-google-user',
        name: 'Aarav Sharma',
        email: 'aarav.sharma@greenroots.demo',
        role: 'customer',
      };
      persistDemoUser(demoGoogleUser);
      showToast('Signed in with Demo Google Account');
      closeAuthModal();
      return demoGoogleUser;
    }

    const cred = await signInWithPopup(auth, googleProvider);
    showToast(`Welcome, ${cred.user.displayName || 'Plant Lover'}!`);
    closeAuthModal();
    return cred.user;
  };

  const loginAsDemoUser = () => {
    const demoUser = {
      uid: 'demo-customer-01',
      name: 'Meera Nair',
      email: 'meera@greenroots.demo',
      role: 'customer',
    };
    persistDemoUser(demoUser);
    showToast('Signed in as Demo Customer (Meera Nair)');
    closeAuthModal();
    return demoUser;
  };

  const loginAsDemoAdmin = () => {
    const adminUser = {
      uid: 'demo-admin-01',
      name: 'Nursery Admin',
      email: 'admin@greenroots.in',
      role: 'admin',
    };
    persistDemoUser(adminUser);
    showToast('Demo Admin Access enabled');
    closeAuthModal();
    return adminUser;
  };

  const logout = async () => {
    if (isDemoMode) {
      persistDemoUser(null);
      showToast('Signed out successfully', 'info');
      return;
    }
    await signOut(auth);
    showToast('Signed out successfully', 'info');
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        isDemoMode,
        authModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        loginAsDemoUser,
        loginAsDemoAdmin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
