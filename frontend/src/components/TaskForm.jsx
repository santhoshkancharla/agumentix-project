import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../store/slices/taskSlice';
import { PlusCircle } from 'lucide-react';

function TaskForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    deadline: '',
  });

  const dispatch = useDispatch();
  const { title, description, category, deadline } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(createTask(formData));
    setFormData({ title: '', description: '', category: '', deadline: '' });
  };

  return (
    <div className="task-form-container">
      <h2 className="task-form-title">
        <PlusCircle size={24} style={{ verticalAlign: 'middle', marginRight: '8px', color: 'var(--primary)' }} />
        New Task
      </h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-input"
            name="title"
            value={title}
            onChange={onChange}
            required
            placeholder="E.g., Complete project proposal"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-input"
            style={{ minHeight: '100px', resize: 'vertical' }}
            name="description"
            value={description}
            onChange={onChange}
            required
            placeholder="Provide task details..."
          />
        </div>
        <div className="form-group">
          <label className="form-label">Category</label>
          <input
            type="text"
            className="form-input"
            name="category"
            value={category}
            onChange={onChange}
            required
            placeholder="E.g., Work, Personal"
          />
        </div>
        <div className="form-group" style={{ marginBottom: '2rem' }}>
          <label className="form-label">Deadline</label>
          <input
            type="date"
            className="form-input"
            name="deadline"
            value={deadline}
            onChange={onChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
