import React, { useState } from 'react';
import './TaskItem.css';
import TaskForm from './TaskForm';
import { taskAPI } from '../services/api';

/**
 * TaskItem Component
 * 
 * Displays a single task with options to toggle completion and delete.
 * 
 * Props:
 * - task: object - The task data
 * - onToggleComplete: function(id, completed) - Called when task completion is toggled
 * - onDelete: function(id) - Called when task is deleted
 * 
 * Interview discussion:
 * - Component composition vs prop drilling
 * - Optimistic updates vs waiting for server response
 * - How would you add edit functionality?
 */

function TaskItem({ task, onToggleComplete, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTaskFormOpen, setTaskFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [ priority, setPriority] = useState("")


  const handleToggleComplete = () => {
    onToggleComplete(task._id, !task.completed);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      try {
        await onDelete(task._id);
      } catch (error) {
        setIsDeleting(false);
        // Error handling is done in parent component
      }
    }
  };

  const ColorHelper = {
    "low": "green",
    "medium": "yellow",
    "high": "red"
  }

  const handleUpdateForm = async (task) => {
    try {
      setIsSubmitting(true);
      setError(null);

      let clonedTask = { ...task };

      clonedTask.priority = newPriority;


      const response = await taskAPI.updateTask(clonedTask);
    } catch (error) {
      setError(error.message);
      console.error('Error creating task:', error);
    }
  }


  return (

    <>


      {
        isTaskFormOpen && (
          <>
            <TaskForm onSubmit={handleUpdateForm} isEditing
            
            setnewPriority={setPriority}
            />

          </>
        )
      }
      <div className={`task-item ${task.completed ? 'completed' : ''}`}

        onClick={(e) => setTaskFormOpen(true)}
      >
        <div className="task-content">
          <div className="task-header">


            <h1
              aria-label='priority-picker'
              style={{
                backgroundColor: `${ColorHelper[task.priority]}`
              }}


            >{task.priority}</h1>
            <h3
              aria-label='title'

            >{task.title}</h3>
            <span className="task-status">
              {task.completed ? '✓ Completed' : '○ Pending'}
            </span>
          </div>

          {task.description && (
            <p

              aria-label="description" className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <small>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
          </div>
        </div>

        <div className="task-actions">
          <button

            aria-label="Call to action"
            className={`btn ${task.completed ? 'btn-primary' : 'btn-success'}`}
            onClick={handleToggleComplete}
          >
            {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
          </button>

          <button
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>





    </>
  );
}

export default TaskItem;
