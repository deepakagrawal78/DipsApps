import React, { useState } from 'react';
import { ActivityLevel, DietType, RegionCuisine, UserProfile } from '../types';
import { calculateBMR, calculateTDEE } from '../services/vitalityEngine';
import { ChevronRight, Check } from 'lucide-react';

interface ProfileSetupProps {
  onComplete: (profile: UserProfile) => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: 30,
    gender: 'Male',
    weight: 70,
    height: 170,
    activityLevel: ActivityLevel.Sedentary,
    dietType: DietType.Standard,
    cuisinePreference: RegionCuisine.NorthIndian,
    targetWeight: 65,
    targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +90 days
  });

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else finishSetup();
  };

  const finishSetup = () => {
    // Calculate BMR and TDEE
    const bmr = calculateBMR(
      formData.weight!,
      formData.height!,
      formData.age!,
      formData.gender as 'Male' | 'Female'
    );
    const tdee = calculateTDEE(bmr, formData.activityLevel!);

    const fullProfile: UserProfile = {
      ...(formData as UserProfile),
      bmr,
      tdee,
      streakDays: 0,
      subscriptionDaysEarned: 0,
      isPremium: false,
    };
    onComplete(fullProfile);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Setup Your Profile</h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-600">
            Step {step}/3
          </span>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700">The Basics</h3>
            <div>
              <label className="mb-1 block text-sm text-gray-600">Name</label>
              <input type="text" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500 focus:outline-none" 
                value={formData.name} onChange={e => handleChange('name', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="mb-1 block text-sm text-gray-600">Age</label>
                 <input type="number" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.age} onChange={e => handleChange('age', parseInt(e.target.value))} />
              </div>
              <div>
                 <label className="mb-1 block text-sm text-gray-600">Gender</label>
                 <select className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.gender} onChange={e => handleChange('gender', e.target.value)}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                 </select>
              </div>
            </div>
             <div className="grid grid-cols-2 gap-4">
              <div>
                 <label className="mb-1 block text-sm text-gray-600">Weight (kg)</label>
                 <input type="number" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.weight} onChange={e => handleChange('weight', parseInt(e.target.value))} />
              </div>
              <div>
                 <label className="mb-1 block text-sm text-gray-600">Height (cm)</label>
                 <input type="number" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.height} onChange={e => handleChange('height', parseInt(e.target.value))} />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700">Lifestyle & Culture</h3>
            <div>
              <label className="mb-1 block text-sm text-gray-600">Activity Level</label>
              <select className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                value={formData.activityLevel} onChange={e => handleChange('activityLevel', parseFloat(e.target.value))}>
                <option value={ActivityLevel.Sedentary}>Sedentary (Office Job)</option>
                <option value={ActivityLevel.LightlyActive}>Lightly Active (1-3 days/week)</option>
                <option value={ActivityLevel.ModeratelyActive}>Moderately Active</option>
                <option value={ActivityLevel.VeryActive}>Very Active</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-600">Dietary Preference</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(DietType).map(diet => (
                  <button key={diet}
                    onClick={() => handleChange('dietType', diet)}
                    className={`rounded-lg border p-2 text-sm ${formData.dietType === diet ? 'bg-emerald-100 border-emerald-500 text-emerald-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>
             <div>
              <label className="mb-1 block text-sm text-gray-600">Regional Cuisine</label>
              <select className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                value={formData.cuisinePreference} onChange={e => handleChange('cuisinePreference', e.target.value)}>
                {Object.values(RegionCuisine).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <p className="mt-1 text-xs text-gray-500">
                Determines default recipes (e.g., North Indian uses 'Katori', South Indian priorities rice).
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
             <h3 className="text-lg font-medium text-gray-700">Goals</h3>
             <div>
                 <label className="mb-1 block text-sm text-gray-600">Target Weight (kg)</label>
                 <input type="number" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.targetWeight} onChange={e => handleChange('targetWeight', parseInt(e.target.value))} />
              </div>
              <div>
                 <label className="mb-1 block text-sm text-gray-600">Target Date</label>
                 <input type="date" className="w-full rounded-lg border border-gray-300 p-2 focus:border-emerald-500"
                  value={formData.targetDate} onChange={e => handleChange('targetDate', e.target.value)} />
              </div>
              <div className="rounded-lg bg-orange-50 p-4 border border-orange-100">
                <h4 className="font-semibold text-orange-800">Dynamic Calculation Preview</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Based on your BMR ({calculateBMR(formData.weight!, formData.height!, formData.age!, formData.gender as any)}), 
                  Project Vitality will automatically adjust your daily calories if you overeat on weekends.
                </p>
              </div>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            onClick={handleNext}
            className="flex items-center rounded-lg bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700"
          >
            {step === 3 ? 'Start Journey' : 'Next'}
            <ChevronRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
