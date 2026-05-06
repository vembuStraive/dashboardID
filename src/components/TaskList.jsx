import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';

export default function TaskList({ excelData }) {
  const defaultTasks = [
    {
      id: 1,
      title: 'Design homepage mockup',
      project: 'Website Redesign',
      priority: 'high',
      dueDate: 'Today',
      assigned: 'Sarah'
    },
    {
      id: 2,
      title: 'Review API documentation',
      project: 'API Integration',
      priority: 'medium',
      dueDate: 'Tomorrow',
      assigned: 'John'
    },
    {
      id: 3,
      title: 'Test user authentication',
      project: 'Mobile App',
      priority: 'high',
      dueDate: 'May 5',
      assigned: 'You'
    },
    {
      id: 4,
      title: 'Update database schema',
      project: 'API Integration',
      priority: 'medium',
      dueDate: 'May 8',
      assigned: 'Mike'
    },
    {
      id: 5,
      title: 'Implement payment gateway',
      project: 'Website Redesign',
      priority: 'low',
      dueDate: 'May 15',
      assigned: 'Emma'
    },
  ];

  const tasks = excelData?.tasks
    ? excelData.tasks.map((t, idx) => ({
        id: idx + 1,
        title: t.Title,
        project: t.Project,
        priority: t.Priority?.toLowerCase() || 'medium',
        dueDate: t.DueDate,
        assigned: t.Assigned
      }))
    : defaultTasks;

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <div className="task-list-section">
      <div className="section-header">
        <h2>My Tasks</h2>
        <a href="#" className="see-all">View All</a>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-item">
            <div className="task-checkbox">
              <input type="checkbox" id={`task-${task.id}`} />
              <label htmlFor={`task-${task.id}`}></label>
            </div>

            <div className="task-content">
              <p className="task-title">{task.title}</p>
              <p className="task-project">{task.project}</p>
            </div>

            <div className="task-meta">
              <span className="task-priority" style={{ color: getPriorityColor(task.priority) }}>
                ●
              </span>
              <span className="task-due">{task.dueDate}</span>
              <span className="task-assigned">{task.assigned}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>
        View All Tasks
      </button>
    </div>
  );
}
