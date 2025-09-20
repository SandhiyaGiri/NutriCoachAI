'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { getAuthenticatedUser } from '@/services/user';

interface UserDetails {
    id: string;
    name: string;
    email: string | null;
    age: number;
    height: number;
    weight: number;
    gender: 'female' | 'male' | 'other' | 'prefer-not-to-say';
    dietaryPreference: string;
    city: string;
    country: string;
    maritalStatus: 'single' | 'married' | 'divorced' | 'widowed';
    occupation: string;
    cgmRecords: { date: string; glucose: number }[];
}

// This is a mock user for the simplified auth flow
const mockUser = {
  uid: 'mock-user-id',
  email: 'user@example.com',
  displayName: 'Jane Doe',
  photoURL: null,
};


interface AuthContextType {
  user: Partial<User> | null;
  userDetails: UserDetails | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<any>;
  signUp: (email: string, pass: string, firstName: string, lastName: string) => Promise<any>;
  signInWithGoogle: () => Promise<any>;
  signOut: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Partial<User> | null>(null);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    // Check if user is "logged in" from a previous session
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const storedUser = localStorage.getItem('user');
    if (isLoggedIn === 'true' && storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
       getAuthenticatedUser(parsedUser).then(details => {
         setUserDetails(details);
         setLoading(false);
       });
    } else {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string, pass: string) => {
     console.log('Bypassing Firebase sign-in');
     localStorage.setItem('isLoggedIn', 'true');
     // To make sign-in more realistic in this mock setup, let's try to find if this user signed up before.
     const storedUser = localStorage.getItem('user');
     let currentUser;
     if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.email === email) {
            currentUser = parsedUser;
        }
     }
     
     if (!currentUser) {
        // If user not found, create one with a default name from the email.
        const displayName = email.split('@')[0];
        currentUser = { ...mockUser, email, displayName };
     }

     localStorage.setItem('user', JSON.stringify(currentUser));
     setUser(currentUser as User);
     const details = await getAuthenticatedUser(currentUser);
     setUserDetails(details);
     return Promise.resolve();
  };

  const signUp = async (email: string, pass: string, firstName: string, lastName: string) => {
    console.log('Bypassing Firebase sign-up');
    const displayName = `${firstName} ${lastName}`;
    const currentUser = { ...mockUser, uid: `mock-${email}`, email, displayName };
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(currentUser));
    setUser(currentUser as User);
    const details = await getAuthenticatedUser(currentUser);
    setUserDetails(details);
    return Promise.resolve();
  };

  const signInWithGoogle = async () => {
    console.log('Bypassing Firebase Google sign-in');
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser as User);
    const details = await getAuthenticatedUser(mockUser);
    setUserDetails(details);
    return Promise.resolve();
  };



  const signOut = async () => {
    console.log('Signing out');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    setUser(null);
    setUserDetails(null);
    return Promise.resolve();
  };

  const value = { user, userDetails, loading, signIn, signUp, signInWithGoogle, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
