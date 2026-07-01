import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bell, CheckCheck, Calendar, Wallet, Receipt, Trophy, UserPlus, AlertCircle } from 'lucide-react';
import { notificationApi } from '../../features/notification/notificationApi';
import { useAppSelector } from '../../hooks/useRedux';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { formatDate, formatTime } from '../../lib/utils';

const TYPE_ICONS: Record<string, any> = {
  UPCOMING_MATCH: Calendar,
  FUND_DUE_REMINDER: Wallet,
  PAYMENT_RECEIVED: Wallet,
  EXPENSE_ADDED: Receipt,
  NEW_MATCH: Trophy,
  NEW_PLAYER: UserPlus,
  MATCH_RESULT: Trophy,
  GENERAL: AlertCircle,
};

export default function NotificationsPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);
  const queryClient = useQueryClient();

  const { data: res } = useQuery({
    queryKey: ['notifications', activeTeamId],
    queryFn: () => notificationApi.getByTeam(activeTeamId!),
    enabled: !!activeTeamId,
  });

  const markAllRead = useMutation({
    mutationFn: () => notificationApi.markAllRead(activeTeamId!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications', activeTeamId] }),
  });

  const notifications = res?.data?.data || [];
  const unreadCount = notifications.filter((n: any) => !n.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{unreadCount} unread notifications</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" onClick={() => markAllRead.mutate()}>
            <CheckCheck className="w-4 h-4 mr-2" />Mark All Read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((notification: any) => {
          const Icon = TYPE_ICONS[notification.type] || Bell;
          return (
            <Card
              key={notification.id}
              padding="md"
              variant={notification.isRead ? 'default' : 'glass'}
              className={`${!notification.isRead ? 'border-l-4 border-l-emerald-500' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${notification.isRead ? 'bg-gray-100 dark:bg-gray-800' : 'bg-emerald-100 dark:bg-emerald-900/30'}`}>
                  <Icon className={`w-5 h-5 ${notification.isRead ? 'text-gray-400' : 'text-emerald-600'}`} />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{notification.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{notification.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(notification.createdAt)} at {formatTime(notification.createdAt)}</p>
                </div>
                {!notification.isRead && <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />}
              </div>
            </Card>
          );
        })}

        {notifications.length === 0 && (
          <Card padding="lg" className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No notifications</h3>
            <p className="text-gray-500 mt-1">You're all caught up!</p>
          </Card>
        )}
      </div>
    </div>
  );
}
