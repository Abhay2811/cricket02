import { useQuery } from '@tanstack/react-query';
import { Trophy, Target, Zap, Shield, Award, TrendingUp } from 'lucide-react';
import { useAppSelector } from '../../hooks/useRedux';
import { playerApi } from '../../features/player/playerApi';
import { teamApi } from '../../features/team/teamApi';
import Card from '../../components/ui/Card';
import StatCard from '../../components/shared/StatCard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

export default function StatisticsPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);

  const { data: playersRes } = useQuery({
    queryKey: ['teamPlayers', activeTeamId],
    queryFn: () => playerApi.getByTeam(activeTeamId!),
    enabled: !!activeTeamId,
  });

  const { data: statsRes } = useQuery({
    queryKey: ['teamStats', activeTeamId],
    queryFn: () => teamApi.getStats(activeTeamId!),
    enabled: !!activeTeamId,
  });

  const players = playersRes?.data?.data || [];
  const stats = statsRes?.data?.data;

  const topRunScorers = [...players].sort((a: any, b: any) => b.runs - a.runs).slice(0, 5);
  const topWicketTakers = [...players].sort((a: any, b: any) => b.wickets - a.wickets).slice(0, 5);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Statistics & Rankings</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Win %" value={`${stats?.winPercentage || 0}%`} icon={<TrendingUp className="w-5 h-5" />} />
        <StatCard title="Total Runs" value={players.reduce((s: number, p: any) => s + p.runs, 0)} icon={<Target className="w-5 h-5" />} />
        <StatCard title="Total Wickets" value={players.reduce((s: number, p: any) => s + p.wickets, 0)} icon={<Shield className="w-5 h-5" />} />
        <StatCard title="Total Sixes" value={players.reduce((s: number, p: any) => s + p.sixes, 0)} icon={<Zap className="w-5 h-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" /> Top Run Scorers
          </h3>
          <div className="space-y-3">
            {topRunScorers.map((player: any, i: number) => (
              <div key={player.id} className="flex items-center gap-3">
                <span className="w-6 text-center font-bold text-gray-400">{i + 1}</span>
                <img src={player.profilePicture || `https://ui-avatars.com/api/?name=${player.name}&background=059669&color=fff&size=32`} className="w-8 h-8 rounded-full" alt={player.name} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{player.name}</p>
                  <p className="text-xs text-gray-500">{player.matches} matches</p>
                </div>
                <p className="text-lg font-bold text-emerald-600">{player.runs}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-500" /> Top Wicket Takers
          </h3>
          <div className="space-y-3">
            {topWicketTakers.map((player: any, i: number) => (
              <div key={player.id} className="flex items-center gap-3">
                <span className="w-6 text-center font-bold text-gray-400">{i + 1}</span>
                <img src={player.profilePicture || `https://ui-avatars.com/api/?name=${player.name}&background=059669&color=fff&size=32`} className="w-8 h-8 rounded-full" alt={player.name} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{player.name}</p>
                  <p className="text-xs text-gray-500">Econ: {player.economy?.toFixed(1)}</p>
                </div>
                <p className="text-lg font-bold text-blue-600">{player.wickets}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card padding="lg">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Runs Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topRunScorers}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Bar dataKey="runs" fill="#059669" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
