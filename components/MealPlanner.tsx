import React, { useState } from 'react';
import { UserProfile, RegionCuisine } from '../types';
import { generateSmartMealSuggestion } from '../services/geminiService';
import { Calendar, ChevronRight, ChevronLeft, Plus, Sparkles } from 'lucide-react';
import { CUISINE_DEFAULTS } from '../constants';

interface MealPlannerProps {
  user: UserProfile;
}

type MealSlot = 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner';

const MealPlanner: React.FC<MealPlannerProps> = ({ user }) => {
  const [selectedDay, setSelectedDay] = useState(0); // 0 = Today
  const [weekPlan, setWeekPlan] = useState<Record<number, Record<MealSlot, string>>>({
    0: {
      Breakfast: CUISINE_DEFAULTS[user.cuisinePreference][2] || 'Oats',
      Lunch: CUISINE_DEFAULTS[user.cuisinePreference][0] || 'Meal',
      Snack: 'Green Tea & Nuts',
      Dinner: CUISINE_DEFAULTS[user.cuisinePreference][1] || 'Light Meal'
    }
  });
  const [loadingAI, setLoadingAI] = useState<string | null>(null);

  const days = ['Today', 'Tomorrow', '+2 Days', '+3 Days', '+4 Days', '+5 Days', '+6 Days'];
  const slots: MealSlot[] = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

  const handleGenerateMeal = async (slot: MealSlot) => {
    setLoadingAI(slot);
    const suggestion = await generateSmartMealSuggestion(user, slot);
    setWeekPlan(prev => ({
      ...prev,
      [selectedDay]: {
        ...prev[selectedDay],
        [slot]: suggestion
      }
    }));
    setLoadingAI(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Rolling 7-Day Planner</h2>
        <div className="flex gap-2">
           <button className="p-2 hover:bg-gray-200 rounded-full"><ChevronLeft className="h-5 w-5 text-gray-600"/></button>
           <span className="font-mono text-sm font-medium bg-gray-100 px-3 py-1.5 rounded">{days[selectedDay]}</span>
           <button className="p-2 hover:bg-gray-200 rounded-full" onClick={() => setSelectedDay((p) => Math.min(p+1, 6))}><ChevronRight className="h-5 w-5 text-gray-600"/></button>
        </div>
      </div>

      <div className="grid gap-4">
        {slots.map((slot) => (
          <div key={slot} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">{slot}</h4>
                <p className="mt-2 text-lg font-medium text-gray-800">
                  {weekPlan[selectedDay]?.[slot] || (
                    <span className="text-gray-400 italic">Not planned yet</span>
                  )}
                </p>
                <div className="mt-2 flex gap-2">
                   <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                     {slot === 'Lunch' || slot === 'Dinner' ? 'Katori Size: Med' : 'Portion: 1'}
                   </span>
                </div>
              </div>
              
              <button 
                onClick={() => handleGenerateMeal(slot)}
                disabled={loadingAI === slot}
                className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition-colors"
              >
                {loadingAI === slot ? (
                   <span className="animate-pulse">Thinking...</span>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" />
                    AI Suggest
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="rounded-lg bg-orange-50 p-4 border border-orange-100 text-sm text-orange-800">
        <strong>Tip:</strong> You can enable "Cook Once, Eat Twice" in settings to automatically schedule leftovers for the next day's lunch.
      </div>
    </div>
  );
};

export default MealPlanner;
