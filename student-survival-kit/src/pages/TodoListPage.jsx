import { useState, useMemo } from 'react';
import { useStudentData } from '../context/StudentDataContext';
import { useToast } from '../context/ToastContext';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import InputField from '../components/InputField';
import Modal from '../components/Modal';

export default function TodoListPage() {
  const { todos, addTodo, updateTodo, deleteTodo, toggleTodo } = useStudentData();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Assignment',
    priority: 'Medium',
    deadline: new Date().toISOString().slice(0, 10),
  });

  const filteredTodos = useMemo(() => {
    const q = search.toLowerCase();
    return todos
      .filter((item) => {
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'completed' ? item.completed : !item.completed);
        const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
        const matchesSearch = !q || item.title.toLowerCase().includes(q);
        return matchesStatus && matchesCategory && matchesSearch;
      })
      .sort((a, b) => a.deadline.localeCompare(b.deadline));
  }, [todos, statusFilter, categoryFilter, search]);

  const openModal = (todo = null) => {
    if (todo) {
      setEditingId(todo.id);
      setForm({
        title: todo.title,
        category: todo.category,
        priority: todo.priority,
        deadline: todo.deadline,
      });
    } else {
      setEditingId(null);
      setForm({
        title: '',
        category: 'Assignment',
        priority: 'Medium',
        deadline: new Date().toISOString().slice(0, 10),
      });
    }
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Please enter a task title.', 'error');
      return;
    }

    if (editingId) {
      updateTodo(editingId, form);
      showToast('Task updated!', 'success');
    } else {
      addTodo({ ...form, completed: false });
      showToast('Task added to your list!', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">To-Do List & Deadlines</h1>
          <p className="page-subtitle">
            Manage assignments, tests, and deadlines. Saved automatically in <code>localStorage</code>.
          </p>
        </div>
        <Button onClick={() => openModal()}>+ Add Task / Deadline</Button>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search assignments, tests, deadlines..."
          ariaLabel="Search tasks"
        />
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="all">All Tasks ({todos.length})</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <select
          className="form-control"
          style={{ width: 'auto' }}
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          <option value="Assignment">Assignment</option>
          <option value="Test">Test</option>
          <option value="Deadline">Deadline</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="empty-state">No tasks found for the selected filter.</div>
      ) : (
        <div className="stack-sm">
          {filteredTodos.map((todo) => (
            <article key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', flex: 1 }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  style={{ marginTop: '0.25rem' }}
                />
                <div>
                  <div className="todo-title" style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                    {todo.title}
                  </div>
                  <div className="row-wrap" style={{ marginTop: '0.35rem' }}>
                    <span className="badge badge-info">{todo.category}</span>
                    <span
                      className={`badge ${
                        todo.priority === 'High'
                          ? 'badge-danger'
                          : todo.priority === 'Medium'
                          ? 'badge-warning'
                          : 'badge-neutral'
                      }`}
                    >
                      {todo.priority} Priority
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      Due: {todo.deadline}
                    </span>
                  </div>
                </div>
              </label>

              <div className="row-wrap">
                <Button size="sm" variant="secondary" onClick={() => openModal(todo)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    deleteTodo(todo.id);
                    showToast('Task deleted.', 'info');
                  }}
                >
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Task' : 'New Assignment / Deadline'}>
        <form onSubmit={handleSave}>
          <InputField
            label="Task Title"
            name="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Submit Web Tech Mini Project"
            required
          />
          <div className="grid-2">
            <InputField
              label="Category"
              name="category"
              as="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              options={['Assignment', 'Test', 'Deadline', 'Personal']}
            />
            <InputField
              label="Priority"
              name="priority"
              as="select"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              options={['High', 'Medium', 'Low']}
            />
          </div>
          <InputField
            label="Deadline Date"
            name="deadline"
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            required
          />
          <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Task'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
