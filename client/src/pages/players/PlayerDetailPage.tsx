import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Mail, Phone, Calendar, Award, Zap, Shield, Target } from 'lucide-react';
import { playerApi } from '../../features/player/playerApi';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';
import StatCard from '../../components/shared/StatCard';

export default function PlayerDetailPage() {
  const { id } = useParams();
  const { data: res, isLoading } = useQuery({
    queryKey: ['player', id],
    queryFn: () => playerApi.getById(id!),
    enabled: !!id,
  });

  const player = res?.data?.data;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5, 6].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
      </div>
    );
  }

  if (!player) return <div className="text-center py-12 text-gray-500">Player not found</div>;

  return (
    <div className="space-y-6">
      <Link to={`/teams/${player.teamId}`} className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Team
      </Link>

      {/* Player Profile Header */}
      <Card padding="lg" variant="glass">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <img
            src={player.profilePicture || `https://ui-avatars.com/api/?name=${player.name}&background=059669&color=fff&size=120`}
            alt={player.name}
            className="w-28 h-28 rounded-2xl object-cover border-4 border-emerald-100 dark:border-emerald-900"
          />
          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{player.name}</h1>
            <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
              <Badge variant={player.status === 'ACTIVE' ? 'success' : 'danger'}>{player.status}</Badge>
              {player.role && <Badge variant="default">{player.role}</Badge>}
              {player.jerseyNumber && <Badge variant="info">#{player.jerseyNumber}</Badge>}
            </div>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400 justify-center md:justify-start">
              {player.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{player.email}</span>}
              {player.mobileNumber && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{player.mobileNumber}</span>}
              {player.dateOfBirth && <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(player.dateOfBirth).toLocaleDateString()}</span>}
            </div>
          </div>
          <div className="flex gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-emerald-600">{player.matches}</p>
              <p className="text-xs text-gray-500">Matches</p>
            </div>
            <div className="w-px bg-gray-200 dark:bg-gray-700" />
            <div>
              <p className="text-3xl font-bold text-emerald-600">{player.runs}</p>
              <p className="text-xs text-gray-500">Runs</p>
            </div>
            <div className="w-px bg-gray-200 dark:bg-gray-700" />
            <div>
              <p className="text-3xl font-bold text-emerald-600">{player.wickets}</p>
              <p className="text-xs text-gray-500">Wickets</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Highest Score" value={player.highestScore} icon={<Zap className="w-5 h-5" />} />
        <StatCard title="Average" value={player.average?.toFixed(2) || '0'} icon={<Target className="w-5 h-5" />} />
        <StatCard title="Strike Rate" value={player.strikeRate?.toFixed(2) || '0'} icon={<Award className="w-5 h-5" />} />
        <StatCard title="Economy" value={player.economy?.toFixed(2) || '0'} icon={<Shield className="w-5 h-5" />} />
      </div>

      {/* Batting & Bowling breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card padding="lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Batting Stats</h3>
          <div className="space-y-3">
            {[{ label: 'Runs', value: player.runs }, { label: 'Fours', value: player.fours }, { label: 'Sixes', value: player.sixes }, { label: 'Highest Score', value: player.highestScore }, { label: 'Average', value: player.average?.toFixed(2) }, { label: 'Strike Rate', value: player.strikeRate?.toFixed(2) }].map((stat) => (
              <div key={stat.label} className="flex justify-between items-center py-1">
                <span className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{stat.value || 0}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card padding="lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Bowling Stats</h3>
          <div className="space-y-3">
            {[{ label: 'Wickets', value: player.wickets }, { label: 'Economy', value: player.economy?.toFixed(2) }, { label: 'Best Bowling', value: player.bestBowling || 'N/A' }].map((stat) => (
              <div key={stat.label} className="flex justify-between items-center py-1">
                <span className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Fielding & Awards */}
      <Card padding="lg">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Fielding & Awards</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{player.catches}</p>
            <p className="text-xs text-gray-500">Catches</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{player.stumpings}</p>
            <p className="text-xs text-gray-500">Stumpings</p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <p className="text-2xl font-bold text-amber-500">{player.manOfTheMatch}</p>
            <p className="text-xs text-gray-500">M.O.M Awards</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
