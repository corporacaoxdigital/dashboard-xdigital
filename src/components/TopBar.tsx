import { Bell, User, Menu } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <button className="gray-200 p-2 rounded-lg hover:bg-gray-100 text-gray-600">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex-1 max-w-2xl relative">
          <input
            type="text"
            placeholder="Buscar no dashboard..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
          <div className="absolute left-3 top-2.5 text-gray-400">
            <span className="w-4 h-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-600">
          <Bell className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-sm font-medium text-gray-700">Admin</span>
          <User className="w-4 h-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
}
