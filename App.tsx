import React, { useState } from 'react';
import Layout from './components/Layout';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import MealPlanner from './components/MealPlanner';
import Store from './components/Store';
import Admin from './components/Admin';
import { UserProfile, DailyLog } from './types';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Mock daily log for demonstration
  const [todayLog, setTodayLog] = useState<DailyLog>({
    date: new Date().toISOString().split('T')[0],
    caloriesConsumed: 1950,
    proteinConsumed: 55, // Intentionally low to trigger store suggestion
    steps: 6400,
    waterIntake: 4,
    meals: { breakfast: [], lunch: [], dinner: [], snacks: [] }
  });

  const handleProfileComplete = (profile: UserProfile) => {
    // Simulate finding existing data or setting defaults
    const profileWithGamification = {
        ...profile,
        streakDays: 4,
        subscriptionDaysEarned: 1,
    };
    setUserProfile(profileWithGamification);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} showProfile={!userProfile}>
      {!userProfile ? (
        <ProfileSetup onComplete={handleProfileComplete} />
      ) : (
        <>
          {activeTab === 'dashboard' && <Dashboard user={userProfile} todayLog={todayLog} />}
          {activeTab === 'mealplan' && <MealPlanner user={userProfile} />}
          {activeTab === 'store' && <Store user={userProfile} stats={todayLog} />}
          {activeTab === 'admin' && <Admin />}
        </>
      )}
    </Layout>
  );
};

export default App;
