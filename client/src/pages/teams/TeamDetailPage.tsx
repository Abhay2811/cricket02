import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { teamApi } from '../../features/team/teamApi';
import { playerApi } from '../../features/player/playerApi';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Skeleton from '../../components/ui/Skeleton';
import { MapPin, Phone, UserPlus, Goal } from 'lucide-react';
import { useAppDispatch } from '../../hooks/useRedux';
import { setActiveTeamId } from '../../features/ui/uiSlice';

export default function TeamDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  dispatch(setActiveTeamId(id!));

  const { data: teamRes, isLoading: teamLoading } = useQuery({
    queryKey: ['team', id],
    queryFn: () => teamApi.getById(id!),
    enabled: !!id,
  });

  const { data: playersRes } = useQuery({
    queryKey: ['teamPlayers', id],
    queryFn: () => playerApi.getByTeam(id!),
    enabled: !!id,
  });

  const team = teamRes?.data?.data;
  const players = playersRes?.data?.data || [];

  if (teamLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
      </div>
    );
  }

  if (!team) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Team not found</p>
        <Link to="/teams" className="text-emerald-600 hover:text-emerald-700 mt-2 inline-block">Back to teams</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Team Header */}
      <Card padding="lg" variant="glass">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
            {team.logo ? (
              <img src={team.logo} alt={team.name} className="w-full h-full rounded-2xl object-cover" />
            ) : (
              <Goal className="w-12 h-12 text-emerald-600" />
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{team.name}</h1>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
              {team.city && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{team.city}, {team.state}</span>}
              {team.contactNumber && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{team.contactNumber}</span>}
              {team.homeGround && <span className="flex items-center gap-1"><Goal className="w-4 h-4" />{team.homeGround}</span>}
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-3">{team.description}</p>
          </div>
          <Link to={`/players/add?teamId=${id}`}>
            <Button><UserPlus className="w-4 h-4 mr-2" />Add Player</Button>
          </Link>
        </div>

        {/* Team Members */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Team Members ({team.members?.length || 0})</h3>
          <div className="flex flex-wrap gap-2">
            {team.members?.map((m: any) => (
              <Badge key={m.id} variant={m.role === 'OWNER' ? 'success' : m.role === 'ADMIN' ? 'info' : 'default'}>
                {m.user.name} ({m.role})
              </Badge>
            ))}
          </div>
        </div>
      </Card>

      {/* Players Section */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Players ({players.length})</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {players.map((player: any, i: number) => (
          <motion.div key={player.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
            <Link to={`/players/${player.id}`}>
              <Card padding="md" variant="glass" className="hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <img src={player.profilePicture || `https://ui-avatars.com/api/?name=${player.name}&background=059669&color=fff&size=80`} alt={player.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white truncate">{player.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Badge variant={player.status === 'ACTIVE' ? 'success' : 'danger'} size="sm">{player.status}</Badge>
                      <span>{player.role || 'N/A'}</span>
                      {player.jerseyNumber && <span>#{player.jerseyNumber}</span>}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 text-center text-xs">
                  <div><span className="block font-bold text-gray-900 dark:text-white">{player.runs}</span>Runs</div>
                  <div><span className="block font-bold text-gray-900 dark:text-white">{player.wickets}</span>Wkts</div>
                  <div><span className="block font-bold text-gray-900 dark:text-white">{player.matches}</span>Matches</div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
