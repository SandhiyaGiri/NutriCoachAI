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
}

const mockUser: User = {
    id: '123',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    age: 30,
    height: 165,
    weight: 60,
    gender: 'female',
    dietaryPreference: 'Vegetarian',
    city: 'San Francisco',
    country: 'USA',
    maritalStatus: 'single',
    occupation: 'Software Engineer',
};

export function getUser(): User {
    // In a real app, you would fetch the current logged-in user's data.
    return mockUser;
}
