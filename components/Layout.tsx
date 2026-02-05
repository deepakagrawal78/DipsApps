import React from 'react';
import { LayoutDashboard, Utensils, ShoppingBag, Settings, Activity, HeartPulse } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showProfile: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, showProfile }) => {
  if (showProfile) {
    return <div className="min-h-screen bg-gray-50">{children}</div>;
  }

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'mealplan', icon: Utensils, label: 'Meal Plan' },
    { id: 'store', icon: ShoppingBag, label: 'Store' },
    { id: 'admin', icon: Settings, label: 'Admin' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 -translate-x-full border-r border-gray-200 bg-white transition-transform sm:translate-x-0">
        <div className="flex h-full flex-col px-3 py-4">
          <div className="mb-8 flex items-center pl-2.5">
            <HeartPulse className="mr-3 h-8 w-8 text-emerald-600" />
            <span className="self-center whitespace-nowrap text-xl font-bold text-emerald-900">Vitality</span>
          </div>
          <ul className="space-y-2 font-medium">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`group flex w-full items-center rounded-lg p-3 text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${activeTab === item.id ? 'text-emerald-600' : 'text-gray-500'}`} />
                  <span className="ml-3">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
          
          <div className="mt-auto rounded-lg bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-emerald-800">
              <Activity className="h-4 w-4" />
              <span className="text-sm font-semibold">Health Connect</span>
            </div>
            <p className="mt-1 text-xs text-emerald-600">Sync active. Last update: 2m ago.</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="p-4 sm:ml-64 w-full">
        {children}
      </div>
    </div>
  );
};

export default Layout;
