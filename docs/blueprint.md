# **App Name**: NutriCoachAI

## Core Features:

- User ID Validation: Validates the user ID against a synthetic dataset, prompting for re-entry if invalid, ensuring data security and integrity. LLM does not get invoked during the call. Tool may be used if data requires transformations before validation.
- Mood Tracking: Collects and stores user mood labels (happy, sad, excited, etc.) to compute rolling averages for trend analysis. Can utilize generative AI if insights are desired. For example, insights that find relationships between different moods over time.
- Food Intake Categorization: Utilizes a LLM to categorize meal descriptions into nutrient components (carbs, protein, fat) based on user input.
- CGM Alert: Allows to manually enter Glucose readings, which is then validated against defined ranges (80-300) and trigger alerts when the entered values are out of range.
- Meal Plan Generation: Generates personalized 3-meal plans based on dietary preferences, medical conditions, mood, and CGM data using an LLM. LLM is the critical tool, since the meal plan has to follow medical guidelines, as well as food preferences and current glucose readings.
- Interrupt Agent (General Q&A): Intercepts and answers general user queries using an LLM-based knowledge prompt, seamlessly routing the user back to their previous task.
- Dashboard Visualization: Renders a dashboard with a line chart of CGM readings and a bar chart of mood scores to provide a visual overview of user health trends.

## Style Guidelines:

- Primary color: Deep purple (#673AB7) for a sophisticated and calming feel, relevant to health and wellness.
- Background color: Light gray (#F0F0F0) provides a clean and modern backdrop, making the data and charts stand out.
- Accent color: Teal (#009688) complements the purple and provides a vibrant contrast for call-to-action buttons and important notifications.
- Body and headline font: 'Inter' for a modern, machined, objective, neutral feel.
- Use clean, minimalist icons to represent different features and data points within the app.
- Implement a tabbed or sectioned layout within the chatbot interface for easy navigation between different agents.
- Incorporate subtle animations, such as smooth transitions between tabs and interactive chart updates, to enhance user engagement.