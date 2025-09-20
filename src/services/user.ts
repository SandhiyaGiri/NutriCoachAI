'use server';

// This is a synthetic user service that uses a JSON file as a persistent "database."
// In a real application, this would be replaced by a proper user management system.

import type { User } from 'firebase/auth';
import fs from 'fs/promises';
import path from 'path';

export interface UserDetails {
    id: string;
    name: string;
    email: string | null;
    age: number;
    height: number;
    weight: number;
    gender: 'female' | 'male' | 'other' | 'prefer-not-to-say';
    dietaryPreference: string;
    medicalConditions: string;
    city: string;
    country: string;
    maritalStatus: 'single' | 'married' | 'divorced' | 'widowed';
    occupation: string;
    cgmRecords: { date: string; glucose: number }[];
}

const DB_PATH = path.resolve(process.cwd(), 'src/lib/user-data.json');

async function readData(): Promise<Record<string, UserDetails>> {
    try {
        const data = await fs.readFile(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist, return an empty object.
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return {};
        }
        throw error;
    }
}

async function writeData(data: Record<string, UserDetails>): Promise<void> {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

const defaultUserDetails: Omit<UserDetails, 'id' | 'name' | 'email'> = {
    age: 30,
    height: 165,
    weight: 60,
    gender: 'female',
    dietaryPreference: 'Vegetarian',
    medicalConditions: 'None',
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


export async function getAuthenticatedUser(
  currentUser?: Partial<User> | null,
  update?: Partial<UserDetails>
): Promise<UserDetails | null> {
    // For the simplified flow, we check local storage and return a mock user.
    const isLoggedIn = typeof window !== 'undefined' && localStorage.getItem('isLoggedIn');
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

    let activeUser = currentUser;
    if (!activeUser && isLoggedIn && storedUser) {
        activeUser = JSON.parse(storedUser);
    }
    
    if (activeUser && activeUser.uid) {
        const db = await readData();
        let userDetails = db[activeUser.uid];

        if (!userDetails) {
            // Create a new user if they don't exist in our DB
            userDetails = {
                id: activeUser.uid,
                name: activeUser.displayName || 'User',
                email: activeUser.email || null,
                ...defaultUserDetails,
            };
        }
        
        // Apply updates if any
        if(update) {
            userDetails = { ...userDetails, ...update };
        }

        db[activeUser.uid] = userDetails;
        await writeData(db);

        return userDetails;
    }
    
    return null;
}
