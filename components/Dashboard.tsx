import React, { useEffect, useState } from 'react';
import { UserProfile, DailyLog } from '../types';
import { recalculateWeeklyTargets } from '../services/vitalityEngine';
import {  PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Coins, Flame, Droplets, Footprints, AlertTriangle } from 'lucide-react';
import { getHealthTip } from '../services/geminiService';

interface DashboardProps {
  user: UserProfile;
  todayLog: DailyLog;
}

const Dashboard: React.FC<DashboardProps> = ({ user, todayLog }) => {
  const [healthTip, setHealthTip] = useState<string>("Analyzing your data...");
  const [simulatedWeeklySurplus] = useState(0); // Demo: set to >0 to show dynamic recalc

  useEffect(() => {
    getHealthTip(todayLog).then(setHealthTip);
  }, [todayLog]);

  // Recalculation Demo Logic
  const weeklyBudget = user.tdee * 7 * 0.85; // 15% deficit goal
  const consumedSoFar = (user.tdee * 0.85 * 2) + simulatedWeeklySurplus; // 2 days passed
  const { newDailyTarget, warning } = recalculateWeeklyTargets(weeklyBudget, consumedSoFar, 5);

  const data = [
    { name: 'Consumed', value: todayLog.caloriesConsumed },
    { name: 'Remaining', value: Math.max(0, newDailyTarget - todayLog.caloriesConsumed) },
  ];
  const COLORS = ['#10b981', '#e5e7eb'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Namaste, {user.name}</h1>
           <p className="text-gray-500">Here is your vitality summary for today.</p>
        </div>
        
        {/* Earn Your Days Widget */}
        <div className="mt-4 md:mt-0 flex items-center gap-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white shadow-lg">
          <div className="rounded-full bg-white/20 p-2">
            <Coins className="h-6 w-6 text-yellow-300" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase opacity-90">Subscription Bank</p>
            <p className="text-lg font-bold">{user.subscriptionDaysEarned} Days Earned</p>
          </div>
          <div className="h-8 w-px bg-white/30"></div>
          <div className="text-center">
             <p className="text-2xl font-bold leading-none">{user.streakDays}</p>
             <p className="text-[10px] uppercase">Streak</p>
          </div>
        </div>
      </div>

      {warning && (
         <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-700 border border-red-200">
           <AlertTriangle className="h-5 w-5 shrink-0" />
           <p className="text-sm font-medium">{warning}</p>
         </div>
      )}

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Calorie Card */}
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 relative overflow-hidden">
          <h3 className="text-lg font-semibold text-gray-800">Dynamic Calories</h3>
          <div className="h-48 w-full flex items-center justify-center relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={data}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                   stroke="none"
                 >
                   {data.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
               </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-gray-900">{todayLog.caloriesConsumed}</span>
                <span className="text-xs text-gray-500">of {newDailyTarget} kcal</span>
             </div>
          </div>
          <p className="text-center text-sm text-gray-500">
            Target adjusted automatically based on weekly adherence.
          </p>
        </div>

        {/* Macros & Activity */}
        <div className="space-y-6">
           {/* Protein Card */}
           <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="font-semibold text-gray-800">Protein</h3>
                 <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Target: 120g</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2">
                 <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${Math.min((todayLog.proteinConsumed / 120) * 100, 100)}%` }}></div>
              </div>
              <p className="text-sm text-gray-600">{todayLog.proteinConsumed}g consumed</p>
           </div>

           {/* Steps Card */}
           <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                   <Footprints className="h-5 w-5" />
                 </div>
                 <h3 className="font-semibold text-gray-800">Steps</h3>
              </div>
              <p className="text-2xl font-bold text-gray-900">{todayLog.steps.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Synced via Health Connect</p>
           </div>
        </div>

        {/* AI Tip Card */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-md relative overflow-hidden">
           <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
           <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
             <Flame className="h-5 w-5 text-yellow-300" /> Vitality AI
           </h3>
           <p className="italic text-emerald-50 text-sm leading-relaxed">
             "{healthTip}"
           </p>
           <button 
             onClick={() => setHealthTip("Getting new tip...")}
             className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold transition-colors">
             Refresh Tip
           </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
