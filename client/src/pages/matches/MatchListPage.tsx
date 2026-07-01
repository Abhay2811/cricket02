import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Trophy, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { matchApi } from '../../features/match/matchApi';
import { useAppSelector } from '../../hooks/useRedux';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';

const STATUS_FILTERS = ['ALL', 'SCHEDULED', 'COMPLETED', 'CANCELLED'];

export default function MatchListPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { data: res, isLoading } = useQuery({
    queryKey: ['matches', activeTeamId, statusFilter],
    queryFn: () => matchApi.getByTeam(activeTeamId!, { status: statusFilter !== 'ALL' ? statusFilter : undefined }),
    enabled: !!activeTeamId,
  });

  const matches = res?.data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Matches</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Schedule and manage matches</p>
        </div>
        <Link to="/matches/create">
          <Button><Plus className="w-4 h-4 mr-2" />Schedule Match</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setStatusFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              statusFilter === f
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : matches.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <Trophy className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">No matches found</h3>
          <p className="text-gray-500 mt-1">Schedule your first match</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map((match: any, i: number) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/matches/${match.id}`}>
                <Card padding="md" variant="glass" className="hover:shadow-md transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                        <Trophy className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">vs {match.opponentTeam}</h3>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(match.matchDate).toLocaleDateString()}</span>
                          {match.ground && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{match.ground}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={match.status === 'COMPLETED' ? 'success' : match.status === 'SCHEDULED' ? 'info' : 'danger'}>
                        {match.status}
                      </Badge>
                      {match.winner && (
                        <p className="text-sm font-medium text-emerald-600 mt-1">{match.winner} won</p>
                      )}
                    </div>
                  </div>
                  {(match.teamScore != null || match.opponentScore != null) && (
                    <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <div className="text-center">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{match.teamScore}/{match.teamWickets || '-'}</p>
                        <p className="text-xs text-gray-500">Your Team</p>
                      </div>
                      <span className="text-gray-400 font-bold">VS</span>
                      <div className="text-center">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">{match.opponentScore}/{match.opponentWickets || '-'}</p>
                        <p className="text-xs text-gray-500">{match.opponentTeam}</p>
                      </div>
                    </div>
                  )}
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
