import { useMemo, useState } from 'react';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import FilterButtons from './components/FilterButtons/FilterButtons.jsx';
import TaskCard from './components/TaskCard/TaskCard.jsx';
import tasksData from './data/tasks.js';

export default function App() {
  const [filter, setFilter] = useState('ALL');

  const filteredTasks = useMemo(() => {
    const { status, priority } =
      filter === 'COMPLETED'
        ? { status: 'completed', priority: null }
        : filter === 'PENDING'
          ? { status: 'pending', priority: null }
          : filter === 'HIGH'
            ? { status: null, priority: 'high' }
            : filter === 'MEDIUM'
              ? { status: null, priority: 'medium' }
              : filter === 'LOW'
                ? { status: null, priority: 'low' }
                : { status: null, priority: null };

    return tasksData.filter((t) => {
      const matchesStatus = status ? t.status === status : true;
      const matchesPriority = priority ? t.priority === priority : true;
      return matchesStatus && matchesPriority;
    });
  }, [filter]);

  return (
    <div className="appRoot">
      <Navbar />

      <main className="page">
        <header className="pageHeader">
          <div className="titleWrap">
            <h1 className="pageTitle">Task Badge Board</h1>
            <p className="pageSubtitle">
              A clean React demo board with status + priority badges and state-based filtering.
            </p>
          </div>

          <div className="filterBlock">
            <FilterButtons current={filter} onChange={setFilter} />
          </div>
        </header>

        <section className="cardsSection" aria-label="Task list">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}

          {filteredTasks.length === 0 && (
            <div className="emptyState" role="status" aria-live="polite">
              No tasks match this filter.
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

