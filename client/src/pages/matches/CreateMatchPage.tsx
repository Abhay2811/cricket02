import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { matchApi } from '../../features/match/matchApi';
import { useAppSelector } from '../../hooks/useRedux';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const matchSchema = z.object({
  teamId: z.string().min(1),
  opponentTeam: z.string().min(2, 'Opponent team name is required'),
  matchDate: z.string().min(1, 'Match date is required'),
  matchTime: z.string().optional(),
  ground: z.string().optional(),
  tournament: z.string().optional(),
  overs: z.coerce.number().min(1).max(50).default(20),
});

type MatchForm = z.infer<typeof matchSchema>;

export default function CreateMatchPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { activeTeamId } = useAppSelector((s) => s.ui);

  const { register, handleSubmit, formState: { errors } } = useForm<MatchForm>({
    resolver: zodResolver(matchSchema),
    defaultValues: { teamId: activeTeamId || '', overs: 20 },
  });

  const createMutation = useMutation({
    mutationFn: matchApi.create,
    onSuccess: () => {
      toast.success('Match scheduled!');
      queryClient.invalidateQueries({ queryKey: ['matches', activeTeamId] });
      navigate('/matches');
    },
    onError: (error: any) => toast.error(error.response?.data?.message || 'Failed to schedule match'),
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule Match</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Add a new match to your calendar</p>
      </div>
      <Card padding="lg">
        <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-5">
          <input type="hidden" {...register('teamId')} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Opponent Team *</label>
              <input {...register('opponentTeam')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="Chennai Super Kings" />
              {errors.opponentTeam && <p className="text-red-500 text-xs mt-1">{errors.opponentTeam.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Match Date *</label>
              <input type="date" {...register('matchDate')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" />
              {errors.matchDate && <p className="text-red-500 text-xs mt-1">{errors.matchDate.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Match Time</label>
              <input type="time" {...register('matchTime')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ground</label>
              <input {...register('ground')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="Shivaji Park" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tournament</label>
              <input {...register('tournament')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="Summer League 2026" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Overs</label>
              <input type="number" {...register('overs')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" isLoading={createMutation.isPending}>Schedule Match</Button>
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
