import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    inProgressTasks: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [projectsRes, tasksRes] = await Promise.all([
        axios.get(`${API_URL}/projects`),
        axios.get(`${API_URL}/tasks`)
      ]);

      const tasks = tasksRes.data;
      setStats({
        totalProjects: projectsRes.data.length,
        totalTasks: tasks.length,
        completedTasks: tasks.filter(t => t.status === 'Completed').length,
        inProgressTasks: tasks.filter(t => t.status === 'In Progress').length
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  return (
    <div className="dashboard">
      <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Projects</h3>
          <div className="stat-number">{stats.totalProjects}</div>
          <div className="stat-label">Active projects</div>
        </div>
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <div className="stat-number">{stats.totalTasks}</div>
          <div className="stat-label">All tasks</div>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <div className="stat-number">{stats.inProgressTasks}</div>
          <div className="stat-label">Tasks being worked on</div>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <div className="stat-number">{stats.completedTasks}</div>
          <div className="stat-label">Tasks completed</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
