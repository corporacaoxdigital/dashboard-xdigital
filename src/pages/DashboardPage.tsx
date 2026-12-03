import { DollarSign, Package, Users as UsersIcon, Clock } from 'lucide-react';

const stats = [
  {
    title: 'Vendas Hoje',
    value: 'R$ 12.450,00',
    change: '+12%',
    icon: DollarSign,
    trend: 'up' as const,
  },
  {
    title: 'Pedidos',
    value: '84',
    change: '+5%',
    icon: Package,
    trend: 'up' as const,
  },
  {
    title: 'Clientes Ativos',
    value: '231',
    change: '-2%',
    icon: UsersIcon,
    trend: 'down' as const,
  },
  {
    title: 'Caixa',
    value: 'R$ 8.920,00',
    change: '+8%',
    icon: Clock,
    trend: 'up' as const,
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Visão geral do desempenho da X Digital</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className={`text-xs font-medium mt-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} vs. ontem
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center text-teal-600">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Resumo Executivo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Faturamento Mensal</h3>
            <p className="text-2xl font-bold text-teal-600">R$ 89.450,00</p>
            <p className="text-xs text-gray-500 mt-2">Últimos 30 dias</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Ticket Médio</h3>
            <p className="text-2xl font-bold text-teal-600">R$ 148,21</p>
            <p className="text-xs text-gray-500 mt-2">Por venda</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Conversão</h3>
            <p className="text-2xl font-bold text-teal-600">3,4%</p>
            <p className="text-xs text-gray-500 mt-2">Visitantes → Venda</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Atividade Recente</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-4 p-3 border-b border-gray-100 last:border-0">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-medium">
                U{i}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Venda #{1000 + i} confirmada</p>
                <p className="text-xs text-gray-500">Cliente: Cliente #{i} • Há {i * 10} min</p>
              </div>
              <span className="text-sm font-medium text-green-600">R$ {250 + i * 50},00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
