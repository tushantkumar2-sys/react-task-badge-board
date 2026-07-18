import Badge from '../Badge/Badge.jsx';
import './TaskCard.css';

function statusLabel(status) {
  return status === 'completed' ? 'Completed' : 'Pending';
}

function statusVariant(status) {
  return status === 'completed' ? 'status-completed' : 'status-pending';
}

function priorityVariant(priority) {
  if (priority === 'high') return 'priority-high';
  if (priority === 'medium') return 'priority-medium';
  return 'priority-low';
}

function priorityLabel(priority) {
  if (priority === 'high') return 'High';
  if (priority === 'medium') return 'Medium';
  return 'Low';
}

export default function TaskCard({ task }) {
  return (
    <article className="taskCard" aria-label={`Task: ${task.title}`}>
      <div className="taskTop">
        <h3 className="taskTitle">{task.title}</h3>
        <div className="badgesRow">
          <Badge variant={statusVariant(task.status)}>{statusLabel(task.status)}</Badge>
          <Badge variant={priorityVariant(task.priority)}>{priorityLabel(task.priority)} Priority</Badge>
        </div>
      </div>

      <p className="taskDesc">{task.description}</p>

      <div className="taskFooter" aria-hidden="true">
        <span className="taskGlow" />
      </div>
    </article>
  );
}

