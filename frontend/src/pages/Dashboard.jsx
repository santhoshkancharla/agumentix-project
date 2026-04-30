import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getTasks, reset as taskReset } from '../store/slices/taskSlice';
import { logout, reset as authReset } from '../store/slices/authSlice';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { LogOut } from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { tasks, isLoading, isError, message } = useSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    if (isError) {
      console.log(message);
    }
    if (!user) {
      navigate('/login');
    } else {
      dispatch(getTasks());
    }
    return () => {
      dispatch(taskReset());
    };
  }, [user, navigate, isError, message, dispatch]);

  const onLogout = () => {
    dispatch(logout());
    dispatch(authReset());
    navigate('/login');
  };

  if (isLoading) {
    return <div className="loading-spinner"></div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-title">
            Welcome, {user && user.username}
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Manage your tasks and stay productive.
          </p>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          <LogOut size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
          Logout
        </button>
      </header>

      <div className="dashboard-grid">
        <div className="form-section">
          <TaskForm />
        </div>
        <div className="task-section">
          {tasks.length > 0 ? (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskItem key={task._id} task={task} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--card-bg)', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>You have no tasks</h3>
              <p style={{ color: 'var(--text-muted)' }}>Create one to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
