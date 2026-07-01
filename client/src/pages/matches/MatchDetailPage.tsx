import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Calendar, MapPin, Trophy } from 'lucide-react';
import { matchApi } from '../../features/match/matchApi';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';
import { formatDate } from '../../lib/utils';

export default function MatchDetailPage() {
  const { id } = useParams();

  const { data: res, isLoading } = useQuery({
    queryKey: ['match', id],
    queryFn: () => matchApi.getById(id!),
    enabled: !!id,
  });

  const match = res?.data?.data;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
      </div>
    );
  }

  if (!match) return <div className="text-center py-12 text-gray-500">Match not found</div>;

  return (
    <div className="space-y-6">
      <Link to="/matches" className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Matches
      </Link>

      <Card padding="lg" variant="glass">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">vs {match.opponentTeam}</h1>
            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(match.matchDate)}</span>
              {match.ground && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{match.ground}</span>}
              {match.tournament && <span className="flex items-center gap-1"><Trophy className="w-4 h-4" />{match.tournament}</span>}
            </div>
          </div>
          <Badge variant={match.status === 'COMPLETED' ? 'success' : match.status === 'SCHEDULED' ? 'info' : 'danger'} size="md">
            {match.status}
          </Badge>
        </div>

        {match.status === 'COMPLETED' && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-sm text-gray-500">Your Team</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{match.teamScore}/{match.teamWickets || '-'}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-400">VS</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500">{match.opponentTeam}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{match.opponentScore}/{match.opponentWickets || '-'}</p>
              </div>
            </div>
            {match.winner && (
              <div className="text-center mt-4">
                <p className="text-lg font-semibold text-emerald-600">{match.winner} won</p>
                {match.resultMargin && <p className="text-sm text-gray-500">{match.resultMargin}</p>}
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card padding="md" className="text-center">
          <p className="text-sm text-gray-500">Overs</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{match.overs}</p>
        </Card>
        <Card padding="md" className="text-center">
          <p className="text-sm text-gray-500">Toss Winner</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{match.tossWinner || 'N/A'}</p>
        </Card>
        <Card padding="md" className="text-center">
          <p className="text-sm text-gray-500">Toss Decision</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{match.tossDecision || 'N/A'}</p>
        </Card>
        <Card padding="md" className="text-center">
          <p className="text-sm text-gray-500">Result</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">{match.isDraw ? 'Draw' : match.isAbandoned ? 'Abandoned' : match.winner ? 'Winner' : 'Pending'}</p>
        </Card>
      </div>

      {match.notes && (
        <Card padding="md">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Notes</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{match.notes}</p>
        </Card>
      )}
    </div>
  );
}
