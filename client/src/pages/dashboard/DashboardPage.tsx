import { useQuery } from '@tanstack/react-query';
import {
  Users, Trophy, Wallet, TrendingUp, Activity,
} from 'lucide-react';
import { useAppSelector } from '../../hooks/useRedux';
import { teamApi } from '../../features/team/teamApi';
import StatCard from '../../components/shared/StatCard';
import Card from '../../components/ui/Card';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';

const COLORS = ['#059669', '#10b981', '#6ee7b7', '#a7f3d0', '#047857'];

export default function DashboardPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);

  const { data: statsRes, isLoading } = useQuery({
    queryKey: ['teamStats', activeTeamId],
    queryFn: () => teamApi.getStats(activeTeamId!),
    enabled: !!activeTeamId,
  });

  const stats = statsRes?.data?.data;

  const monthlyData = [
    { month: 'Jan', matches: 4, wins: 3 },
    { month: 'Feb', matches: 6, wins: 4 },
    { month: 'Mar', matches: 3, wins: 2 },
    { month: 'Apr', matches: 5, wins: 5 },
    { month: 'May', matches: 7, wins: 4 },
    { month: 'Jun', matches: 4, wins: 3 },
  ];

  const expenseData = [
    { name: 'Ground', value: 35 },
    { name: 'Equipment', value: 25 },
    { name: 'Jerseys', value: 20 },
    { name: 'Transport', value: 12 },
    { name: 'Other', value: 8 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Your team at a glance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Players"
          value={stats?.totalPlayers || 0}
          icon={<Users className="w-5 h-5 text-emerald-600" />}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Matches"
          value={stats?.totalMatches || 0}
          icon={<Trophy className="w-5 h-5 text-emerald-600" />}
          isLoading={isLoading}
        />
        <StatCard
          title="Win %"
          value={stats?.winPercentage || '0'}
          icon={<TrendingUp className="w-5 h-5 text-emerald-600" />}
          trend={{ value: 12, isPositive: true }}
          isLoading={isLoading}
        />
        <StatCard
          title="Balance"
          value={`₹${stats?.balance?.toLocaleString() || 0}`}
          icon={<Wallet className="w-5 h-5 text-emerald-600" />}
          isLoading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg" variant="glass">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Match Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Bar dataKey="matches" fill="#10b981" radius={[4, 4, 0, 0]} name="Matches" />
              <Bar dataKey="wins" fill="#059669" radius={[4, 4, 0, 0]} name="Wins" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card padding="lg" variant="glass">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {expenseData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {expenseData.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
          <Activity className="w-5 h-5 text-gray-400" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <div className="flex-1">
                <p className="text-sm text-gray-700 dark:text-gray-300">Sample activity item {i}</p>
                <p className="text-xs text-gray-400">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
