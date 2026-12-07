import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { calculateBudget } from '../utils/calculations';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function BudgetCalculatorPage() {
  const { budget, setBudget } = useStudentData();
  const [extraExpenses, setExtraExpenses] = useLocalStorage('ssk_extra_expenses', [
    { id: 'ex-1', title: 'Exam Form & Lab Printouts', amount: 350 },
  ]);
  const [newItem, setNewItem] = useState({ title: '', amount: '' });
  const { showToast } = useToast();

  const extraTotal = useMemo(
    () => extraExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0),
    [extraExpenses]
  );

  const summary = useMemo(
    () =>
      calculateBudget({
        ...budget,
        misc: (Number(budget.misc) || 0) + extraTotal,
      }),
    [budget, extraTotal]
  );

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    const numeric = value === '' ? 0 : Math.max(0, Number(value));
    setBudget((prev) => ({ ...prev, [name]: numeric }));
  };

  const handleAddExtra = (e) => {
    e.preventDefault();
    const amt = Number(newItem.amount);
    if (!newItem.title.trim() || !Number.isFinite(amt) || amt <= 0) {
      showToast('Enter a valid expense title and positive amount.', 'error');
      return;
    }
    setExtraExpenses((prev) => [{ id: `ex-${Date.now()}`, title: newItem.title.trim(), amount: amt }, ...prev]);
    setNewItem({ title: '', amount: '' });
    showToast('Expense logged!', 'success');
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Monthly Budget Calculator</h1>
          <p className="page-subtitle">
            Plan your monthly allowance, hostel rent, food, travel, and savings. Automatically syncs with your Dashboard.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <article className="card">
          <div className="kpi-title">Monthly Income</div>
          <div className="kpi-value">₹{summary.income.toLocaleString('en-IN')}</div>
        </article>
        <article className="card">
          <div className="kpi-title">Total Expenses</div>
          <div className="kpi-value" style={{ color: 'var(--color-danger)' }}>
            ₹{summary.totalExpenses.toLocaleString('en-IN')}
          </div>
        </article>
        <article className="card">
          <div className="kpi-title">Remaining Savings</div>
          <div
            className="kpi-value"
            style={{ color: summary.remainingSavings >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}
          >
            ₹{summary.remainingSavings.toLocaleString('en-IN')}
          </div>
        </article>
        <article className="card">
          <div className="kpi-title">Savings Rate</div>
          <div className="kpi-value">{summary.savingsRate}%</div>
          <span
            className={`badge ${
              summary.status === 'Over Budget'
                ? 'badge-danger'
                : summary.status === 'Healthy Savings'
                ? 'badge-success'
                : 'badge-warning'
            }`}
          >
            {summary.status}
          </span>
        </article>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Enter Monthly Figures (₹)</h2>
          <InputField
            label="Monthly Income / Allowance (₹)"
            name="income"
            type="number"
            min="0"
            value={budget.income}
            onChange={handleFieldChange}
          />
          <div className="grid-2">
            <InputField
              label="Hostel / Room Rent (₹)"
              name="rent"
              type="number"
              min="0"
              value={budget.rent}
              onChange={handleFieldChange}
            />
            <InputField
              label="Food & Canteen (₹)"
              name="food"
              type="number"
              min="0"
              value={budget.food}
              onChange={handleFieldChange}
            />
          </div>
          <div className="grid-2">
            <InputField
              label="Travel & Commute (₹)"
              name="travel"
              type="number"
              min="0"
              value={budget.travel}
              onChange={handleFieldChange}
            />
            <InputField
              label="Base Miscellaneous (₹)"
              name="misc"
              type="number"
              min="0"
              value={budget.misc}
              onChange={handleFieldChange}
              hint={`Plus ₹${extraTotal} from itemized logs below`}
            />
          </div>
        </section>

        <section className="card stack-md">
          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Expense Breakdown</h2>
            <div className="stack-sm">
              {summary.breakdown.map((item) => (
                <div key={item.key}>
                  <div className="row-between" style={{ fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: 600 }}>{item.label}</span>
                    <span>
                      ₹{item.amount.toLocaleString('en-IN')} ({item.shareOfExpense}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${item.shareOfExpense}%`, background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Quick Expense Log</h3>
            <form onSubmit={handleAddExtra} className="row-wrap" style={{ marginBottom: '0.75rem' }}>
              <input
                type="text"
                className="form-control"
                style={{ flex: 2, minWidth: '150px' }}
                placeholder="Item (e.g. Books, Coffee)"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              />
              <input
                type="number"
                className="form-control"
                style={{ flex: 1, minWidth: '90px' }}
                placeholder="₹ Amount"
                value={newItem.amount}
                onChange={(e) => setNewItem({ ...newItem, amount: e.target.value })}
              />
              <Button type="submit" size="sm">Add</Button>
            </form>

            <div className="stack-sm">
              {extraExpenses.map((ex) => (
                <div key={ex.id} className="row-between" style={{ fontSize: '0.88rem' }}>
                  <span>{ex.title}</span>
                  <span className="row-wrap">
                    <strong>₹{ex.amount}</strong>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setExtraExpenses((prev) => prev.filter((item) => item.id !== ex.id))}
                    >
                      ×
                    </Button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
