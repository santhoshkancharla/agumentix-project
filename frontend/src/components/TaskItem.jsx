import { useDispatch } from 'react-redux';
import { updateTaskStatus, deleteTask } from '../store/slices/taskSlice';
import { Trash2, Calendar } from 'lucide-react';

function TaskItem({ task }) {
  const dispatch = useDispatch();

  const handleStatusChange = (status) => {
    dispatch(updateTaskStatus({ id: task._id, status }));
  };

  return (
    <div className="task-item">
      <div className="task-header">
        <div>
          <h3 className="task-title">{task.title}</h3>
          <span className="task-category">
            {task.category}
          </span>
        </div>
        <button
          onClick={() => dispatch(deleteTask(task._id))}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          title="Delete Task"
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      <p className="task-desc">
        {task.description}
      </p>
      
      <div className="task-footer">
        <div className="task-status">
          {['Pending', 'In Progress', 'Completed'].map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              className={`status-badge ${task.status === s ? `active ${s.replace(' ', '')}` : ''}`}
            >
              {s}
            </button>
          ))}
        </div>
        
        {task.deadline && (
          <div className="task-deadline">
            <Calendar size={14} />
            {new Date(task.deadline).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
