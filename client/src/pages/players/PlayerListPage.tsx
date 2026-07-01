import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';
import { playerApi } from '../../features/player/playerApi';
import { useAppSelector } from '../../hooks/useRedux';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

export default function PlayerListPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);
  const [search, setSearch] = useState('');

  const { data: res, isLoading } = useQuery({
    queryKey: ['teamPlayers', activeTeamId, search],
    queryFn: () => playerApi.getByTeam(activeTeamId!, { search: search || undefined }),
    enabled: !!activeTeamId,
  });

  const players = res?.data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Players</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">View and manage team players</p>
        </div>
        <Link to="/players/add">
          <Button><Plus className="w-4 h-4 mr-2" />Add Player</Button>
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 text-sm"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : players.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">No players found</h3>
          <p className="text-gray-500 mt-1">Add players to your team to get started</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {players.map((player: any, i: number) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link to={`/players/${player.id}`}>
                <Card padding="md" variant="glass" className="hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <img
                      src={player.profilePicture || `https://ui-avatars.com/api/?name=${player.name}&background=059669&color=fff&size=80`}
                      alt={player.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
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
      )}
    </div>
  );
}
