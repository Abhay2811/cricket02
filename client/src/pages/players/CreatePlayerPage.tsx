import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { playerApi } from '../../features/player/playerApi';
import { useAppSelector } from '../../hooks/useRedux';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const playerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  teamId: z.string().min(1, 'Team is required'),
  mobileNumber: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  dateOfBirth: z.string().optional(),
  jerseyNumber: z.coerce.number().min(0).max(99).optional(),
  role: z.string().optional(),
  battingStyle: z.string().optional(),
  bowlingStyle: z.string().optional(),
  primarySkill: z.string().optional(),
  secondarySkill: z.string().optional(),
});

type PlayerForm = z.infer<typeof playerSchema>;

const ROLES = ['Batsman', 'Bowler', 'All-rounder', 'WK-Batsman'];
const BATTING_STYLES = ['Right-handed', 'Left-handed'];
const BOWLING_STYLES = [
  'Right-arm Fast', 'Left-arm Fast', 'Right-arm Medium', 'Left-arm Medium',
  'Right-arm Off Spin', 'Left-arm Orthodox Spin', 'Right-arm Leg Spin', 'Left-arm Chinaman',
];

export default function CreatePlayerPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const teamId = searchParams.get('teamId') || useAppSelector((s) => s.ui.activeTeamId) || '';

  const { register, handleSubmit, formState: { errors } } = useForm<PlayerForm>({
    resolver: zodResolver(playerSchema),
    defaultValues: { teamId },
  });

  const createMutation = useMutation({
    mutationFn: playerApi.create,
    onSuccess: () => {
      toast.success('Player added successfully!');
      queryClient.invalidateQueries({ queryKey: ['teamPlayers', teamId] });
      navigate(`/teams/${teamId}`);
    },
    onError: (error: any) => toast.error(error.response?.data?.message || 'Failed to add player'),
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Player</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Add a player to your team</p>
      </div>

      <Card padding="lg">
        <form onSubmit={handleSubmit((data) => createMutation.mutate(data))} className="space-y-5">
          <input type="hidden" {...register('teamId')} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Player Name *</label>
              <input {...register('name')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="Player name" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile</label>
              <input {...register('mobileNumber')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="+91 98765 43210" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" {...register('email')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="player@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Jersey #</label>
              <input type="number" {...register('jerseyNumber')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="18" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date of Birth</label>
              <input type="date" {...register('dateOfBirth')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Cricket Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                <select {...register('role')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select role</option>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Batting Style</label>
                <select {...register('battingStyle')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select style</option>
                  {BATTING_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bowling Style</label>
                <select {...register('bowlingStyle')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select style</option>
                  {BOWLING_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Primary Skill</label>
                <input {...register('primarySkill')} className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500" placeholder="e.g., Cover Drive" />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" isLoading={createMutation.isPending}>Add Player</Button>
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
