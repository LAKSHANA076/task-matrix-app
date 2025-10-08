import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, Check } from 'lucide-react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Homepage', priority: 'High', status: 'In Progress', deadline: '2025-10-15', assignee: 'John Doe' },
    { id: 2, title: 'Backend API', priority: 'High', status: 'Completed', deadline: '2025-10-10', assignee: 'Jane Smith' },
    { id: 3, title: 'Testing Phase', priority: 'Medium', status: 'Pending', deadline: '2025-10-20', assignee: 'Mike Johnson' },
    { id: 4, title: 'Documentation', priority: 'Low', status: 'In Progress', deadline: '2025-10-25', assignee: 'Sarah Williams' },
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    priority: 'Medium',
    status: 'Pending',
    deadline: '',
    assignee: ''
  });

  const handleAddTask = () => {
    if (!newTask.title || !newTask.assignee || !newTask.deadline) {
      alert('Please fill all fields');
      return;
    }
    const task = {
      id: Date.now(),
      ...newTask
    };
    setTasks([...tasks, task]);
    setNewTask({ title: '', priority: 'Medium', status: 'Pending', deadline: '', assignee: '' });
    setShowAddForm(false);
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditForm({ ...task });
  };

  const saveEdit = () => {
    setTasks(tasks.map(t => t.id === editingId ? editForm : t));
    setEditingId(null);
    setEditForm({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const getPriorityClass = (priority) => {
    switch(priority) {
      case 'High': return 'badge-high';
      case 'Medium': return 'badge-medium';
      case 'Low': return 'badge-low';
      default: return 'badge-pending';
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'Completed': return 'badge-completed';
      case 'In Progress': return 'badge-progress';
      case 'Pending': return 'badge-pending';
      default: return 'badge-pending';
    }
  };

  return (
    <div className="app-container">
      <div className="max-width">
        {/* Header */}
        <div className="header-card">
          <div className="header-content">
            <div>
              <h1 className="header-title">Task Management Matrix</h1>
              <p className="header-subtitle">Organize and track your team's tasks efficiently</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn btn-primary"
            >
              <Plus size={20} />
              Add Task
            </button>
          </div>
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <div className="form-card">
            <h2 className="form-title">Add New Task</h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Task Title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="form-input"
              />
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="form-select"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <select
                value={newTask.status}
                onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                className="form-select"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <input
                type="date"
                value={newTask.deadline}
                onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                className="form-input"
              />
              <input
                type="text"
                placeholder="Assignee Name"
                value={newTask.assignee}
                onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                className="form-input"
              />
            </div>
            <div className="form-actions">
              <button onClick={handleAddTask} className="btn btn-success">
                <Check size={18} />
                Add Task
              </button>
              <button onClick={() => setShowAddForm(false)} className="btn btn-secondary">
                <X size={18} />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Task Matrix Table */}
        <div className="table-card">
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Deadline</th>
                  <th>Assignee</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    {editingId === task.id ? (
                      <>
                        <td>
                          <input
                            type="text"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            className="form-input"
                          />
                        </td>
                        <td>
                          <select
                            value={editForm.priority}
                            onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                            className="form-select"
                          >
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                          </select>
                        </td>
                        <td>
                          <select
                            value={editForm.status}
                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                            className="form-select"
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </select>
                        </td>
                        <td>
                          <input
                            type="date"
                            value={editForm.deadline}
                            onChange={(e) => setEditForm({ ...editForm, deadline: e.target.value })}
                            className="form-input"
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editForm.assignee}
                            onChange={(e) => setEditForm({ ...editForm, assignee: e.target.value })}
                            className="form-input"
                          />
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button onClick={saveEdit} className="btn btn-small btn-success" title="Save">
                              <Save size={16} />
                            </button>
                            <button onClick={cancelEdit} className="btn btn-small btn-secondary" title="Cancel">
                              <X size={16} />
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="task-title">{task.title}</td>
                        <td>
                          <span className={`badge ${getPriorityClass(task.priority)}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${getStatusClass(task.status)}`}>
                            {task.status}
                          </span>
                        </td>
                        <td>{task.deadline}</td>
                        <td>{task.assignee}</td>
                        <td>
                          <div className="action-buttons">
                            <button onClick={() => startEdit(task)} className="btn btn-small btn-edit" title="Edit">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => deleteTask(task.id)} className="btn btn-small btn-delete" title="Delete">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Summary Footer */}
          <div className="table-footer">
            <div className="footer-content">
              <span className="stat-text">Total Tasks: <strong className="stat-value stat-total">{tasks.length}</strong></span>
              <div className="footer-stats">
                <span className="stat-text">Completed: <strong className="stat-value stat-completed">{tasks.filter(t => t.status === 'Completed').length}</strong></span>
                <span className="stat-text">In Progress: <strong className="stat-value stat-progress">{tasks.filter(t => t.status === 'In Progress').length}</strong></span>
                <span className="stat-text">Pending: <strong className="stat-value stat-pending">{tasks.filter(t => t.status === 'Pending').length}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;