import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle, Clock, AlertCircle, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { fundApi } from '../../features/fund/fundApi';
import { useAppSelector } from '../../hooks/useRedux';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';

export default function FundManagementPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);
  const queryClient = useQueryClient();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [amount, setAmount] = useState(500);

  const { data: res } = useQuery({
    queryKey: ['funds', activeTeamId],
    queryFn: () => fundApi.getByTeam(activeTeamId!),
    enabled: !!activeTeamId,
  });

  const createFund = useMutation({
    mutationFn: () => fundApi.create({ teamId: activeTeamId!, month, year, amount }),
    onSuccess: () => {
      toast.success('Fund record created!');
      queryClient.invalidateQueries({ queryKey: ['funds', activeTeamId] });
      setShowCreateModal(false);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });

  const recordPayment = useMutation({
    mutationFn: (data: any) => fundApi.recordPayment(data),
    onSuccess: () => {
      toast.success('Payment recorded!');
      queryClient.invalidateQueries({ queryKey: ['funds', activeTeamId] });
    },
  });

  const funds = res?.data?.data || [];
  const totalCollected = funds.reduce((sum: number, f: any) =>
    sum + f.payments.filter((p: any) => p.status !== 'PENDING').reduce((s: number, p: any) => s + p.amount, 0), 0
  );
  const totalPending = funds.reduce((sum: number, f: any) =>
    sum + f.payments.filter((p: any) => p.status === 'PENDING').reduce((s: number, p: any) => s + p.amount, 0), 0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Fund Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track monthly contributions</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}><Plus className="w-4 h-4 mr-2" />New Fund Record</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md" className="bg-emerald-50 dark:bg-emerald-900/20">
          <p className="text-sm text-emerald-600 dark:text-emerald-400">Total Collected</p>
          <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">₹{totalCollected.toLocaleString()}</p>
        </Card>
        <Card padding="md" className="bg-amber-50 dark:bg-amber-900/20">
          <p className="text-sm text-amber-600 dark:text-amber-400">Pending Collection</p>
          <p className="text-2xl font-bold text-amber-700 dark:text-amber-300 mt-1">₹{totalPending.toLocaleString()}</p>
        </Card>
        <Card padding="md" className="bg-blue-50 dark:bg-blue-900/20">
          <p className="text-sm text-blue-600 dark:text-blue-400">Total Records</p>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">{funds.length}</p>
        </Card>
      </div>

      {funds.map((fund: any) => (
        <Card key={fund.id} padding="md" variant="glass">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {new Date(fund.year, fund.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
              <span className="text-sm font-normal text-gray-500 ml-2">(₹{fund.amount}/member)</span>
            </h3>
            <Badge variant={fund.payments.every((p: any) => p.status === 'PAID') ? 'success' : 'info'}>
              {fund.payments.filter((p: any) => p.status === 'PAID').length}/{fund.payments.length} Paid
            </Badge>
          </div>
          <div className="space-y-2">
            {fund.payments.map((payment: any) => (
              <div key={payment.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <div className="flex items-center gap-3">
                  <img
                    src={payment.user?.profilePicture || `https://ui-avatars.com/api/?name=${payment.user?.name}&background=059669&color=fff&size=32`}
                    className="w-8 h-8 rounded-full"
                    alt={payment.user?.name}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{payment.user?.name}</p>
                    <p className="text-xs text-gray-400">₹{payment.amount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {payment.status === 'PAID' ? (
                    <Badge variant="success"><CheckCircle className="w-3 h-3 mr-1" />Paid</Badge>
                  ) : payment.status === 'PARTIAL' ? (
                    <Badge variant="info"><Clock className="w-3 h-3 mr-1" />Partial</Badge>
                  ) : (
                    <>
                      <Badge variant="danger"><AlertCircle className="w-3 h-3 mr-1" />Due</Badge>
                      <button
                        onClick={() => recordPayment.mutate({ paymentId: payment.id, amount: fund.amount, status: 'PAID' })}
                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Mark Paid
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Fund Record">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Month</label>
              <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{new Date(2000, i).toLocaleString('default', { month: 'long' })}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Amount per member (₹)</label>
            <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <Button className="w-full" onClick={() => createFund.mutate()} isLoading={createFund.isPending}>Create Fund Record</Button>
        </div>
      </Modal>
    </div>
  );
}
