import React, { useState } from 'react';
import { 
  Plus, 
  AlertCircle, 
  Utensils, 
  Home, 
  Car, 
  Ticket, 
  ShoppingBag, 
  X,
  CheckCircle2
} from 'lucide-react';
import { type Expense, MOCK_EXPENSES } from '../data/mockData';

interface BudgetPageProps {
  totalBudget: number;
  expenses: Expense[];
  onAddExpense: (expense: Expense) => void;
}

export const BudgetPage: React.FC<BudgetPageProps> = ({
  totalBudget = 1200,
  expenses = MOCK_EXPENSES,
  onAddExpense
}) => {
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Expense['category']>('Food');

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = totalBudget - totalSpent;
  const percentageSpent = Math.min(Math.round((totalSpent / totalBudget) * 100), 100);

  // Category aggregations
  const categories = [
    { name: 'Accommodation', icon: Home, color: 'bg-indigo-500' },
    { name: 'Food', icon: Utensils, color: 'bg-amber-500' },
    { name: 'Transport', icon: Car, color: 'bg-emerald-500' },
    { name: 'Activities', icon: Ticket, color: 'bg-teal-500' },
    { name: 'Shopping', icon: ShoppingBag, color: 'bg-rose-500' },
  ];

  const categoryTotals = categories.map(cat => {
    const sum = expenses
      .filter(e => e.category === cat.name)
      .reduce((a, b) => a + b.amount, 0);
    return { ...cat, sum };
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) return;

    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      title: title.trim(),
      category,
      amount: Number(amount),
      date: 'Oct 13',
      paymentMethod: 'Cash (THB)'
    };

    onAddExpense(newExpense);
    setTitle('');
    setAmount('');
    setIsAddingExpense(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Smart Financial Guardian
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900 mt-2">
            Trip Budget Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time calculation of expenses, category caps, and daily spending velocity.
          </p>
        </div>

        <button
          onClick={() => setIsAddingExpense(true)}
          className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Log New Expense</span>
        </button>
      </div>

      {/* Overview Cards & SVG Circular Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SVG Circular Progress Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 flex flex-col items-center justify-center text-center">
          
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Budget Utilization
          </h3>

          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#E2E8F0"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#0D9488"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * percentageSpent) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-heading text-3xl font-extrabold text-slate-900">{percentageSpent}%</span>
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Used</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 w-full pt-2 border-t border-slate-100 text-center">
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Total Cap</span>
              <span className="text-sm font-bold text-slate-900">${totalBudget}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Spent</span>
              <span className="text-sm font-bold text-teal-700">${totalSpent}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Remaining</span>
              <span className="text-sm font-bold text-emerald-600">${remainingBudget}</span>
            </div>
          </div>

          {remainingBudget > 0 ? (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Spending speed is optimal. On track to save ~$140!</span>
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Budget exceeded! Consider switching to local food options.</span>
            </div>
          )}

        </div>

        {/* Category Breakdown Bar Charts */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Category Breakdown
          </h3>

          <div className="space-y-3">
            {categoryTotals.map(cat => {
              const Icon = cat.icon;
              const catPercent = totalSpent > 0 ? Math.round((cat.sum / totalSpent) * 100) : 0;
              return (
                <div key={cat.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-2 text-slate-800">
                      <span className={`p-1.5 rounded-lg text-white ${cat.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      {cat.name}
                    </span>
                    <span className="text-slate-900">${cat.sum} ({catPercent}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className={`${cat.color} h-full rounded-full`} style={{ width: `${catPercent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Expense Log List */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Recent Logged Expenses
          </h3>
          <span className="text-xs text-slate-500 font-semibold">{expenses.length} Entries</span>
        </div>

        <div className="divide-y divide-slate-100">
          {expenses.map(exp => (
            <div key={exp.id} className="py-3 flex items-center justify-between text-xs hover:bg-slate-50/80 px-2 rounded-xl transition-colors">
              <div className="space-y-0.5">
                <span className="font-bold text-slate-900 block text-sm">{exp.title}</span>
                <span className="text-slate-500">
                  {exp.date} • {exp.category} • {exp.paymentMethod}
                </span>
              </div>
              <span className="font-extrabold text-slate-900 text-sm">
                -${exp.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Expense Form Modal */}
      {isAddingExpense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-heading text-lg font-bold text-slate-900">Log New Expense</h3>
              <button onClick={() => setIsAddingExpense(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Expense Title</label>
                <input
                  type="text"
                  placeholder="e.g. Mango Sticky Rice Snack"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Amount ($)</label>
                  <input
                    type="number"
                    placeholder="15"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-teal-500"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none"
                  >
                    <option value="Food">Food</option>
                    <option value="Accommodation">Accommodation</option>
                    <option value="Transport">Transport</option>
                    <option value="Activities">Activities</option>
                    <option value="Shopping">Shopping</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingExpense(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 shadow-md"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
