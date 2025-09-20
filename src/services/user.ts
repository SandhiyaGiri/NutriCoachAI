// This is a synthetic user service.
// In a real application, this would be replaced by a proper user management system.

import { auth } from '@/lib/firebase';
import type { User } from 'firebase/auth';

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

const mockUserDetails: Omit<UserDetails, 'id' | 'name' | 'email'> = {
    age: 30,
    height: 165,
    weight: 60,
    gender: 'female',
    dietaryPreference: 'Vegetarian',
    city: 'San Francisco',
    country: 'USA',
    maritalStatus: 'single',
    occupation: 'Software Engineer',
    cgmRecords: [
        { date: 'May 1', glucose: 110 },
        { date: 'May 2', glucose: 125 },
        { date: 'May 3', glucose: 105 },
        { date: 'May 4', glucose: 130 },
        { date: 'May 5', glucose: 140 },
        { date: 'May 6', glucose: 120 },
        { date: 'May 7', glucose: 135 },
    ],
};

export async function getAuthenticatedUser(currentUser?: Partial<User> | null): Promise<UserDetails | null> {
    // In a real app, you would fetch the user's profile from a database (like Firestore)
    // using firebaseUser.uid. For this prototype, we'll merge auth details with mock data.
    
    // For the simplified flow, we check local storage and return a mock user.
    const isLoggedIn = typeof window !== 'undefined' && localStorage.getItem('isLoggedIn');
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

    let activeUser = currentUser;
    if (!activeUser && isLoggedIn && storedUser) {
        activeUser = JSON.parse(storedUser);
    }
    
    if (activeUser) {
        return {
            id: activeUser.uid || 'mock-user-id',
            name: activeUser.displayName || 'User',
            email: activeUser.email || 'user@example.com',
            ...mockUserDetails
        };
    }
    
    // The original Firebase logic is kept as a fallback but won't be hit in the simplified flow.
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
        return null;
    }

    return {
        id: firebaseUser.uid,
        name: firebaseUser.displayName || 'User',
        email: firebaseUser.email,
        ...mockUserDetails
    };
}
