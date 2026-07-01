import { useState } from 'react';
import { Download, FileText, BarChart3, DollarSign, Users } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const REPORT_TYPES = [
  { id: 'fund', label: 'Monthly Fund Report', icon: DollarSign, description: 'Summary of monthly contributions and pending dues' },
  { id: 'expense', label: 'Expense Report', icon: BarChart3, description: 'Categorized expense summary with totals' },
  { id: 'match', label: 'Match Report', icon: FileText, description: 'Match results, scores, and win/loss analysis' },
  { id: 'player', label: 'Player Performance Report', icon: Users, description: 'Individual player stats and rankings' },
];

const EXPORT_FORMATS = ['PDF', 'Excel', 'CSV'];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('fund');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [exportFormat, setExportFormat] = useState('PDF');

  const handleExport = () => {
    alert(`Exporting ${selectedReport} report as ${exportFormat}...\nStart: ${dateRange.start}\nEnd: ${dateRange.end}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Generate and export team reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {REPORT_TYPES.map((report) => {
          const Icon = report.icon;
          return (
            <button key={report.id} onClick={() => setSelectedReport(report.id)}
              className={`text-left p-4 rounded-xl border-2 transition-all ${
                selectedReport === report.id
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300'
              }`}
            >
              <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 inline-block mb-2">
                <Icon className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="font-medium text-gray-900 dark:text-white text-sm">{report.label}</h3>
              <p className="text-xs text-gray-500 mt-1">{report.description}</p>
            </button>
          );
        })}
      </div>

      <Card padding="lg">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Export Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
            <input type="date" value={dateRange.start} onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
            <input type="date" value={dateRange.end} onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Format</label>
            <div className="flex gap-2">
              {EXPORT_FORMATS.map((f) => (
                <button key={f} onClick={() => setExportFormat(f)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                    exportFormat === f
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400'
                  }`}
                >{f}</button>
              ))}
            </div>
          </div>
        </div>
        <Button onClick={handleExport}><Download className="w-4 h-4 mr-2" />Export {REPORT_TYPES.find(r => r.id === selectedReport)?.label}</Button>
      </Card>
    </div>
  );
}
