import React from 'react';
import { LayoutDashboard, ShoppingCart, Users, CreditCard, Settings, LogOut } from 'lucide-react';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'vendas', label: 'Vendas', icon: ShoppingCart },
  { key: 'clientes', label: 'Clientes', icon: Users },
  { key: 'produtos', label: 'Produtos', icon: CreditCard },
  { key: 'caixa', label: 'Caixa', icon: Settings },
];

type Page = 'dashboard' | 'vendas' | 'clientes' | 'produtos' | 'caixa';

export function Sidebar() {
  const [activePage, setActivePage] = React.useState<Page>('dashboard');

  return (
    <aside className="w-64 bg-navy-950 text-white flex flex-col border-r border-navy-900">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xs">XD</span>
        </div>
        <span className="font-bold text-lg tracking-tight">X Digital</span>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = activePage === item.key;
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setActivePage(item.key as Page)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-teal-500/20 text-teal-300 border border-teal-500/50'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-navy-900">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-700 transition-colors text-sm font-medium">
          <LogOut className="w-5 h-5" />
          Sair
        </button>
      </div>
    </aside>
  );
}
