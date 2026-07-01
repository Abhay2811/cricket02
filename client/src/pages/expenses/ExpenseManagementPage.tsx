import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Receipt } from 'lucide-react';
import toast from 'react-hot-toast';
import { expenseApi } from '../../features/expense/expenseApi';
import { useAppSelector } from '../../hooks/useRedux';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { formatCurrency, formatDate } from '../../lib/utils';

const CATEGORIES = ['ALL', 'BAT', 'BALL', 'JERSEY', 'GROUND_FEE', 'TOURNAMENT_FEE', 'TRANSPORT', 'REFRESHMENTS', 'MISCELLANEOUS'];

export default function ExpenseManagementPage() {
  const { activeTeamId } = useAppSelector((s) => s.ui);
  const queryClient = useQueryClient();
  const [showAddModal, setShowAddModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [form, setForm] = useState({ amount: '', category: 'MISCELLANEOUS', description: '', date: new Date().toISOString().split('T')[0] });

  const { data: res } = useQuery({
    queryKey: ['expenses', activeTeamId, categoryFilter],
    queryFn: () => expenseApi.getByTeam(activeTeamId!, { category: categoryFilter !== 'ALL' ? categoryFilter : undefined }),
    enabled: !!activeTeamId,
  });

  const addExpense = useMutation({
    mutationFn: () => expenseApi.create({ teamId: activeTeamId!, ...form, amount: parseFloat(form.amount) }),
    onSuccess: () => {
      toast.success('Expense added!');
      queryClient.invalidateQueries({ queryKey: ['expenses', activeTeamId] });
      setShowAddModal(false);
      setForm({ amount: '', category: 'MISCELLANEOUS', description: '', date: new Date().toISOString().split('T')[0] });
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });

  const { expenses, total } = res?.data?.data || { expenses: [], total: 0 };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Expenses</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track team expenses</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}><Plus className="w-4 h-4 mr-2" />Add Expense</Button>
      </div>

      <Card padding="md" className="bg-emerald-50 dark:bg-emerald-900/20">
        <p className="text-sm text-emerald-600 dark:text-emerald-400">Total Expenses</p>
        <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">{formatCurrency(total)}</p>
      </Card>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCategoryFilter(c)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              categoryFilter === c ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
            }`}
          >{c === 'ALL' ? 'All' : c.replace(/_/g, ' ').toLowerCase()}</button>
        ))}
      </div>

      <div className="space-y-3">
        {expenses.map((expense: any, i: number) => (
          <motion.div key={expense.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
            <Card padding="md" variant="glass">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{expense.description || expense.category.replace(/_/g, ' ')}</p>
                    <div className="flex gap-2 text-xs text-gray-500 mt-0.5">
                      <Badge variant="info" size="sm">{expense.category}</Badge>
                      <span>{formatDate(expense.date)}</span>
                      {expense.addedBy && <span>by {expense.addedBy.name}</span>}
                    </div>
                  </div>
                </div>
                <p className="text-lg font-bold text-red-500">{formatCurrency(expense.amount)}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Expense">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Amount (₹)</label>
            <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              {CATEGORIES.filter(c => c !== 'ALL').map((c) => (
                <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <Button className="w-full" onClick={() => addExpense.mutate()} isLoading={addExpense.isPending}>Add Expense</Button>
        </div>
      </Modal>
    </div>
  );
}
