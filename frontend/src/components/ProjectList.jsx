import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

const ProjectList = () => {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    members: [],
    status: 'Active'
  });

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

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
      if (editingProject) {
        await axios.put(`${API_URL}/projects/${editingProject._id}`, formData);
      } else {
        await axios.post(`${API_URL}/projects`, formData);
      }
      fetchProjects();
      closeModal();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving project');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await axios.delete(`${API_URL}/projects/${id}`);
        fetchProjects();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting project');
      }
    }
  };

  const openModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        name: project.name,
        description: project.description || '',
        members: project.members.map(m => m._id),
        status: project.status
      });
    } else {
      setEditingProject(null);
      setFormData({ name: '', description: '', members: [], status: 'Active' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProject(null);
    setFormData({ name: '', description: '', members: [], status: 'Active' });
  };

  const handleMemberToggle = (userId) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.includes(userId)
        ? prev.members.filter(id => id !== userId)
        : [...prev.members, userId]
    }));
  };

  const canManageProjects = user?.role === 'Admin' || user?.role === 'Project Manager';

  return (
    <div className="card">
      <div className="card-header">
        <h2>Projects</h2>
        {canManageProjects && (
          <button onClick={() => openModal()} className="btn btn-primary">
            + New Project
          </button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet</p>
          {canManageProjects && (
            <button onClick={() => openModal()} className="btn btn-primary">
              Create First Project
            </button>
          )}
        </div>
      ) : (
        projects.map(project => (
          <div key={project._id} className="list-item">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="item-meta">
              <span>Status: <strong>{project.status}</strong></span>
              <span>Members: <strong>{project.members.length}</strong></span>
              <span>Created by: <strong>{project.createdBy.name}</strong></span>
            </div>
            {canManageProjects && (
              <div className="item-actions">
                <button onClick={() => openModal(project)} className="btn btn-primary">
                  Edit
                </button>
                <button onClick={() => handleDelete(project._id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingProject ? 'Edit Project' : 'New Project'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Project Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
              <div className="form-group">
                <label>Team Members</label>
                <div style={{ maxHeight: '150px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '4px', padding: '10px' }}>
                  {users.map(u => (
                    <div key={u._id} style={{ marginBottom: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={formData.members.includes(u._id)}
                          onChange={() => handleMemberToggle(u._id)}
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
                  {editingProject ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
