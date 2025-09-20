export interface CgmDataPoint {
  date: string;
  glucose: number;
}

export interface MoodDataPoint {
  date: string;
  mood: string;
  score: number;
}

// CGM data for last 7 entries
export const cgmData: CgmDataPoint[] = [
  { date: 'May 1', glucose: 110 },
  { date: 'May 2', glucose: 125 },
  { date: 'May 3', glucose: 105 },
  { date: 'May 4', glucose: 130 },
  { date: 'May 5', glucose: 140 },
  { date: 'May 6', glucose: 120 },
  { date: 'May 7', glucose: 135 },
];

// Mood data for last 7 entries
export const moodData: MoodDataPoint[] = [
  { date: 'May 1', mood: 'Tired', score: 2 },
  { date: 'May 2', mood: 'Happy', score: 4 },
  { date: 'May 3', mood: 'Neutral', score: 3 },
  { date: 'May 4', mood: 'Excited', score: 5 },
  { date: 'May 5', mood: 'Sad', score: 1 },
  { date: 'May 6', mood: 'Happy', score: 4 },
  { date: 'May 7', mood: 'Neutral', score: 3 },
];

export const moods: string[] = ['Sad', 'Tired', 'Neutral', 'Happy', 'Excited'];

export const dietaryPreferences: string[] = [
  'Anything',
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Keto',
  'Paleo',
];
