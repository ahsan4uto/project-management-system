import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    project: '',
    assignedTo: [],
    status: 'To Do',
    priority: 'Medium'
  });

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/projects`);
      setProjects(response.data);
    } catch (err) {
      console.error('Error fetching projects:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/auth/users`);
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await axios.put(`${API_URL}/tasks/${editingTask._id}`, formData);
      } else {
        await axios.post(`${API_URL}/tasks`, formData);
      }
      fetchTasks();
      closeModal();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving task');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_URL}/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting task');
      }
    }
  };

  const openModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setFormData({
        title: task.title,
        description: task.description || '',
        project: task.project._id,
        assignedTo: task.assignedTo.map(u => u._id),
        status: task.status,
        priority: task.priority
      });
    } else {
      setEditingTask(null);
      setFormData({
        title: '',
        description: '',
        project: projects[0]?._id || '',
        assignedTo: [],
        status: 'To Do',
        priority: 'Medium'
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  const handleAssigneeToggle = (userId) => {
    setFormData(prev => ({
      ...prev,
      assignedTo: prev.assignedTo.includes(userId)
        ? prev.assignedTo.filter(id => id !== userId)
        : [...prev.assignedTo, userId]
    }));
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'status-badge status-completed';
      case 'In Progress': return 'status-badge status-in-progress';
      default: return 'status-badge status-todo';
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Tasks</h2>
        <button onClick={() => openModal()} className="btn btn-primary">
          + New Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks yet</p>
          <button onClick={() => openModal()} className="btn btn-primary">
            Create First Task
          </button>
        </div>
      ) : (
        tasks.map(task => (
          <div key={task._id} className="list-item">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="item-meta">
              <span className={getStatusClass(task.status)}>{task.status}</span>
              <span>Priority: <strong>{task.priority}</strong></span>
              <span>Project: <strong>{task.project.name}</strong></span>
              <span>Assigned: <strong>{task.assignedTo.length} member(s)</strong></span>
            </div>
            <div className="item-actions">
              <button onClick={() => openModal(task)} className="btn btn-primary">
                Edit
              </button>
              <button onClick={() => handleDelete(task._id)} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingTask ? 'Edit Task' : 'New Task'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Task Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Project *</label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  required
                >
                  <option value="">Select Project</option>
                  {projects.map(p => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Assign To</label>
                <div style={{ maxHeight: '150px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '4px', padding: '10px' }}>
                  {users.map(u => (
                    <div key={u._id} style={{ marginBottom: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={formData.assignedTo.includes(u._id)}
                          onChange={() => handleAssigneeToggle(u._id)}
                          style={{ marginRight: '8px' }}
                        />
                        {u.name} ({u.role})
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={closeModal} className="btn">
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  {editingTask ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;
