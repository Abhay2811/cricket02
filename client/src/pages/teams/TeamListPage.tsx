import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, MapPin, Goal } from 'lucide-react';
import { teamApi } from '../../features/team/teamApi';
import { useAppDispatch } from '../../hooks/useRedux';
import { setActiveTeamId } from '../../features/ui/uiSlice';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

export default function TeamListPage() {
  const dispatch = useAppDispatch();
  const { data: teamsRes, isLoading } = useQuery({
    queryKey: ['myTeams'],
    queryFn: teamApi.getMyTeams,
  });

  const teams = teamsRes?.data?.data || [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Teams</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your cricket teams</p>
        </div>
        <Link to="/teams/create">
          <Button><Plus className="w-4 h-4 mr-2" />Create Team</Button>
        </Link>
      </div>

      {teams.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <Goal className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No teams yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Create your first team to get started</p>
          <Link to="/teams/create">
            <Button><Plus className="w-4 h-4 mr-2" />Create Team</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map((team: any, i: number) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/teams/${team.id}`} onClick={() => dispatch(setActiveTeamId(team.id))}>
                <Card padding="md" variant="glass" className="h-full hover:shadow-lg hover:-translate-y-1 cursor-pointer transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                      {team.logo ? (
                        <img src={team.logo} alt={team.name} className="w-full h-full rounded-xl object-cover" />
                      ) : (
                        <Goal className="w-7 h-7 text-emerald-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-white truncate">{team.name}</h3>
                      {team.city && (
                        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center mt-1">
                          <MapPin className="w-3.5 h-3.5 mr-1" />{team.city}{team.state ? `, ${team.state}` : ''}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{team._count?.players || 0}</p>
                      <p className="text-xs text-gray-500">Players</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{team._count?.matches || 0}</p>
                      <p className="text-xs text-gray-500">Matches</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{team._count?.members || 0}</p>
                      <p className="text-xs text-gray-500">Members</p>
                    </div>
                    <div className="ml-auto">
                      <Badge variant={team.myRole === 'OWNER' ? 'success' : 'info'}>{team.myRole}</Badge>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
