// This is a synthetic user service.
// In a real application, this would be replaced by a proper user management system.

interface User {
    id: string;
    name: string;
    email: string;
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

const mockUser: User = {
    id: '123',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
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

export function getUser(): User {
    // In a real app, you would fetch the current logged-in user's data.
    return mockUser;
}
