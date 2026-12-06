
 import { useEffect, useState } from 'react';
import './App.css';

function App() {
const [activeSection, setActiveSection] = useState('dashboard');
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(today);
 const [view, setView] = useState('Month');
const [events, setEvents] = useState(() => {
  const savedEvents = localStorage.getItem('mg-workflow-events');
  return savedEvents ? JSON.parse(savedEvents) : [];
});
const [eventTitle, setEventTitle] = useState('');
const [eventTime, setEventTime] = useState('09:00');

const [taskTitle, setTaskTitle] = useState('');
const [taskDueDate, setTaskDueDate] = useState('');
const [taskPriority, setTaskPriority] = useState('Medium');

const [editingTaskId, setEditingTaskId] = useState(null);
const [editTaskTitle, setEditTaskTitle] = useState('');
const [editTaskDueDate, setEditTaskDueDate] = useState('');

useEffect(() => {
  localStorage.setItem('mg-workflow-events', JSON.stringify(events));
}, [events]);
const [taskFilter, setTaskFilter] = useState('All');
const [projectName, setProjectName] = useState('');
const [projectDescription, setProjectDescription] = useState('');
const [projectStatus, setProjectStatus] = useState('Planning');
const [projectStartDate, setProjectStartDate] = useState('');
const [projectDeadline, setProjectDeadline] = useState('');
const [editingProjectId, setEditingProjectId] = useState(null);
const [editProjectName, setEditProjectName] = useState('');
const [editProjectDescription, setEditProjectDescription] = useState('');
const [editProjectStatus, setEditProjectStatus] = useState('Planning');
const [editProjectStartDate, setEditProjectStartDate] = useState('');
const [editProjectDeadline, setEditProjectDeadline] = useState('');
const [projects, setProjects] = useState(() => {
  const savedProjects = localStorage.getItem('mg-workflow-projects');
  return savedProjects ? JSON.parse(savedProjects) : [];
});
const [learningTitle, setLearningTitle] = useState('');

const [learningDescription, setLearningDescription] = useState('');
const [learningStatus, setLearningStatus] = useState('Not Started');

const [learnings, setLearnings] = useState(() => {
  const savedLearnings = localStorage.getItem('mg-workflow-learnings');
  return savedLearnings ? JSON.parse(savedLearnings) : [];
});

const [editingLearningId, setEditingLearningId] = useState(null);
const [editLearningTitle, setEditLearningTitle] = useState('');
const [editLearningDescription, setEditLearningDescription] = useState('');
const [editLearningStatus, setEditLearningStatus] = useState('Not Started');
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('mg-workflow-tasks');
  return savedTasks ? JSON.parse(savedTasks) : [];
});

useEffect(() => {
  localStorage.setItem('mg-workflow-tasks', JSON.stringify(tasks));
}, [tasks]);

useEffect(() => {
  localStorage.setItem('mg-workflow-projects', JSON.stringify(projects));
}, [projects]);
 useEffect(() => {
  localStorage.setItem('mg-workflow-learnings', JSON.stringify(learnings));
}, [learnings]); 

const monthName = currentDate.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const dateKey = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const sameDay = (a, b) => dateKey(a) === dateKey(b);

  const changeMonth = (amount) => {
  if (view === 'Month') {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + amount,
      1
    );

    setCurrentDate(newDate);
    setSelectedDate(newDate);
  } else {
    const newDate = new Date(selectedDate);

    if (view === 'Week') {
      newDate.setDate(newDate.getDate() + amount * 7);
    } else {
      newDate.setDate(newDate.getDate() + amount);
    }

    setSelectedDate(newDate);
    setCurrentDate(
      new Date(newDate.getFullYear(), newDate.getMonth(), 1)
    );
  }
};

  const goToToday = () => {
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(today);
  };

  const addEvent = (e) => {
    e.preventDefault();

    if (!eventTitle.trim()) return;

    setEvents([
      ...events,
      {
        id: Date.now(),
        title: eventTitle.trim(),
        time: eventTime,
        date: dateKey(selectedDate),
      },
    ]);

    setEventTitle('');
    setEventTime('09:00');
  };

  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

const addProject = (e) => {
  e.preventDefault();

  if (!projectName.trim()) return;

  setProjects([
    ...projects,
    {
      id: Date.now(),
      name: projectName.trim(),
      description: projectDescription.trim(),
      status: projectStatus,
      startDate: projectStartDate,
      deadline: projectDeadline,
    },
  ]);

  setProjectName('');
  setProjectDescription('');
  setProjectStatus('Planning');
  setProjectStartDate('');
  setProjectDeadline('');
};


const startEditingProject = (project) => {
  setEditingProjectId(project.id);
  setEditProjectName(project.name);
  setEditProjectDescription(project.description);
  setEditProjectStatus(project.status);
  setEditProjectStartDate(project.startDate);
  setEditProjectDeadline(project.deadline);
};

const saveEditedProject = (id) => {
  if (!editProjectName.trim()) return;

  setProjects(
    projects.map((project) =>
      project.id === id
        ? {
            ...project,
            name: editProjectName.trim(),
            description: editProjectDescription.trim(),
            status: editProjectStatus,
            startDate: editProjectStartDate,
            deadline: editProjectDeadline,
          }
        : project
    )
  );

  setEditingProjectId(null);
  setEditProjectName('');
  setEditProjectDescription('');
  setEditProjectStatus('Planning');
  setEditProjectStartDate('');
  setEditProjectDeadline('');
};

 const deleteProject = (id) => {
  setProjects(projects.filter((project) => project.id !== id));
};

const addLearning = (e) => {
  e.preventDefault();

  if (!learningTitle.trim()) return;

  setLearnings([
    ...learnings,
    {
      id: Date.now(),
      title: learningTitle.trim(),
      description: learningDescription.trim(),
      status: learningStatus,
    },
  ]);

  setLearningTitle('');
  setLearningDescription('');
  setLearningStatus('Not Started');
};

const deleteLearning = (id) => {
  setLearnings(learnings.filter((learning) => learning.id !== id));
};

const startEditingLearning = (learning) => {
  setEditingLearningId(learning.id);
  setEditLearningTitle(learning.title);
  setEditLearningDescription(learning.description);
  setEditLearningStatus(learning.status);
};

const saveEditedLearning = (id) => {
  if (!editLearningTitle.trim()) return;

  setLearnings(
    learnings.map((learning) =>
      learning.id === id
        ? {
            ...learning,
            title: editLearningTitle.trim(),
            description: editLearningDescription.trim(),
            status: editLearningStatus,
          }
        : learning
    )
  );

  setEditingLearningId(null);
  setEditLearningTitle('');
  setEditLearningDescription('');
  setEditLearningStatus('Not Started');
};

const addTask = (title, dueDate, priority) => {
  if (!title.trim()) return;

  setTasks([
    ...tasks,
    {
      id: Date.now(),
      title: title.trim(),
      dueDate,
      priority,
      completed: false,
    },
  ]);
};

const toggleTask = (id) => {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

const deleteTask = (id) => {
  setTasks(tasks.filter((task) => task.id !== id));
};

const startEditingTask = (task) => {
  setEditingTaskId(task.id);
  setEditTaskTitle(task.title);
  setEditTaskDueDate(task.dueDate);
};

const saveEditedTask = (id) => {
if (!editTaskTitle.trim()) return;

  setTasks(
    tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            title: editTaskTitle.trim(),
            dueDate: editTaskDueDate,
          }
        : task
    )
  );

  setEditingTaskId(null);
  setEditTaskTitle('');
  setEditTaskDueDate('');
};
const totalTasks = tasks.length;

const completedTasks = tasks.filter((task) => task.completed).length;

const pendingTasks = totalTasks - completedTasks;

const filteredTasks = tasks.filter((task) => {
  if (taskFilter === 'Pending') return !task.completed;
  if (taskFilter === 'Completed') return task.completed;
  return true;
});
const upcomingEvents = events
  .filter((event) => event.date >= dateKey(today))
  .sort((a, b) => {
    return (
      a.date.localeCompare(b.date) ||
      a.time.localeCompare(b.time)
    );
  })
  .slice(0, 3);

const recentTasks = [...tasks].slice(-3).reverse();

const handleAddTask = (e) => {
  e.preventDefault();

  addTask(taskTitle, taskDueDate, taskPriority);

  setTaskTitle('');
  setTaskDueDate('');
  setTaskPriority('Medium');
};


  const getEvents = (date) =>
    events
      .filter((event) => event.date === dateKey(date))
      .sort((a, b) => a.time.localeCompare(b.time));

  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay();

    if (view === 'Day') return [selectedDate];

    if (view === 'Week') {
      const start = new Date(selectedDate);
      start.setDate(start.getDate() - start.getDay());

      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(start);
        date.setDate(start.getDate() + index);
        return date;
      });
    }

    const start = new Date(year, month, 1 - startDay);

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
  };

  const calendarDays = getCalendarDays();

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">MG</div>
          <div>
            <h2>MG WorkFlow</h2>
            <span>Workspace</span>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

       <nav className="navigation">
  <a
    href="#dashboard"
    className={activeSection === 'dashboard' ? 'active' : ''}
    onClick={(e) => {
      e.preventDefault();
      setActiveSection('dashboard');
    }}
  >
    ▦ Dashboard
  </a>

  <a
    href="#calendar"
    className={activeSection === 'calendar' ? 'active' : ''}
    onClick={(e) => {
      e.preventDefault();
      setActiveSection('calendar');
    }}
  >
    ▣ My Calendar
  </a>

  <a
    href="#tasks"
    className={activeSection === 'tasks' ? 'active' : ''}
    onClick={(e) => {
      e.preventDefault();
      setActiveSection('tasks');
    }}
  >
    ☑ My Tasks
  </a>

  <a
    href="#projects"
    className={activeSection === 'projects' ? 'active' : ''}
    onClick={(e) => {
      e.preventDefault();
      setActiveSection('projects');
    }}
  >
    ▤ Projects
  </a>

  <a
    href="#learning"
    className={activeSection === 'learning' ? 'active' : ''}
    onClick={(e) => {
      e.preventDefault();
      setActiveSection('learning');
    }}
  >
    ✦ Learning
  </a>
</nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">MG</div>
            <div>
              <strong>My Workspace</strong>
              <span>Personal Account</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="main-content">

        <header className="topbar">
          <span>
  My Workspace / {({
    dashboard: 'Dashboard',
    calendar: 'My Calendar',
    tasks: 'My Tasks',
    projects: 'Projects',
    learning: 'Learning',
  })[activeSection]}
</span>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">♧</button>
            <div className="avatar">MG</div>
          </div>
        </header>

    {activeSection === 'dashboard' && (
<section className="dashboard-workspace" id="dashboard">    

      
  <div className="dashboard-welcome">
    <div>
      <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>
      <h1>Welcome back! 👋</h1>
      <p>Plan smarter. Work better. Achieve more.</p>
    </div>
    <span className="dashboard-date">
      {today.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })}
    </span>
  </div>

  <div className="dashboard-stats">

    <div className="dashboard-stat">
      <span>📋</span>
      <div>
        <h3>{totalTasks}</h3>
        <p>Total Tasks</p>
      </div>
    </div>

    <div className="dashboard-stat">
      <span>✅</span>
      <div>
        <h3>{completedTasks}</h3>
        <p>Completed</p>
      </div>
    </div>

    <div className="dashboard-stat">
      <span>⏳</span>
      <div>
        <h3>{pendingTasks}</h3>
        <p>Pending</p>
      </div>
    </div>

    <div className="dashboard-stat">
      <span>📅</span>
      <div>
        <h3>{upcomingEvents.length}</h3>
        <p>Upcoming Events</p>
      </div>
    </div>

  </div>

  <div className="dashboard-panels">

    <div className="dashboard-panel">
      <h2>Upcoming Events 📅</h2>

      {upcomingEvents.length === 0 ? (
        <p className="empty-events">No upcoming events yet.</p>
      ) : (
        upcomingEvents.map((event) => (
          <div className="dashboard-item" key={event.id}>
            <strong>{event.title}</strong>
            <span>
              {event.date} · {event.time}
            </span>
          </div>
        ))
      )}
    </div>

    <div className="dashboard-panel">
      <h2>Recent Tasks ☑</h2>

      {recentTasks.length === 0 ? (
        <p className="empty-events">No tasks added yet.</p>
      ) : (
        recentTasks.map((task) => (
          <div className="dashboard-item" key={task.id}>
            <strong className={task.completed ? 'completed-task' : ''}>
              {task.title}
            </strong>
            <span>
              {task.completed ? 'Completed' : 'Pending'} · {task.priority} Priority
            </span>
          </div>
        ))
      )}
    </div>

  </div>

</section>
)} 
        
        

    {activeSection === 'calendar' && (
<>   
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>
            <h1>My Calendar 📅</h1>
            <p>Plan your days. Manage your time. Stay organized.</p>
          </div>
          <button
            className="add-button"
           onClick={goToToday}
          >
            + Select Today
          </button>
        </section>

        <section className="calendar-workspace" id="calendar">
          <div className="calendar-toolbar">
            <div className="calendar-heading">
              <h2>{monthName}</h2>
              <p>Manage your schedule and events</p>
            </div>

            <div className="calendar-controls">
              <button onClick={() => changeMonth(-1)}>←</button>
              <button onClick={goToToday}>Today</button>
              <button onClick={() => changeMonth(1)}>→</button>
            </div>

            <div className="view-switcher">
              {['Month', 'Week', 'Day'].map((item) => (
                <button
                  key={item}
                  className={view === item ? 'selected-view' : ''}
                  onClick={() => setView(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className={`calendar-grid ${view.toLowerCase()}-view`}>
            {view !== 'Day' && (
              <div className="calendar-weekdays">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
                  (day) => <div key={day}>{day}</div>
                )}
              </div>
            )}

            <div className="calendar-dates">
              {calendarDays.map((date) => {
                const outsideMonth =
                  date.getMonth() !== currentDate.getMonth();

                return (
                  <button
                    key={dateKey(date)}
                    className={[
                      'calendar-day',
                      outsideMonth && view === 'Month' ? 'outside-month' : '',
                      sameDay(date, today) ? 'today' : '',
                      sameDay(date, selectedDate) ? 'chosen-day' : '',
                    ].join(' ')}
                    onClick={() => setSelectedDate(date)}
                  >
                    <span className="day-number">{date.getDate()}</span>

                    {getEvents(date).map((event) => (
                      <span className="calendar-event" key={event.id}>
                        {event.time} {event.title}
                      </span>
                    ))}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="event-section">
            <div className="event-list">
              <h3>
                Events for {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </h3>

              {getEvents(selectedDate).length === 0 ? (
                <p className="empty-events">
                  No events yet. Add something to your schedule!
                </p>
              ) : (
                getEvents(selectedDate).map((event) => (
                  <div className="event-item" key={event.id}>
                    <span className="event-time">{event.time}</span>
                    <strong>{event.title}</strong>
                    <button
                      className="delete-event"
                      onClick={() => deleteEvent(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>

            <form className="event-form" onSubmit={addEvent}>
              <h3>+ Add a New Event</h3>

              <label htmlFor="event-title">Event title</label>
              <input
                id="event-title"
                type="text"
                placeholder="e.g. Study React"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                required
              />

              <label htmlFor="event-time">Event time</label>
              <input
                id="event-time"
                type="time"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
                required
              />

              <button className="add-event-button" type="submit">
                Add Event
              </button>
            </form>
          </div>
        </section>

        </>
)} 
        <section className="tasks-workspace" id="tasks" hidden={activeSection !== 'tasks'}>
          <div className="tasks-heading">
            <div>
              <h2>My Tasks ☑</h2>
              <p>Organize your work and track your progress.</p>
            </div>
          </div>
<div className="task-stats">

  <div className="stat-card total-card">
    <span className="stat-icon">📋</span>
    <div>
      <h3>{totalTasks}</h3>
      <p>Total Tasks</p>
    </div>
  </div>

  <div className="stat-card completed-card">
    <span className="stat-icon">✅</span>
    <div>
      <h3>{completedTasks}</h3>
      <p>Completed</p>
    </div>
  </div>

  <div className="stat-card pending-card">
    <span className="stat-icon">⏳</span>
    <div>
      <h3>{pendingTasks}</h3>
      <p>Pending</p>
    </div>
  </div>

</div>
          <form className="task-form" onSubmit={handleAddTask}>
            <h3>+ Add a New Task</h3>

            <label htmlFor="task-title">Task name</label>
            <input
              id="task-title"
              type="text"
              placeholder="e.g. Practice React"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              required
            />

            <label htmlFor="task-date">Due date</label>
            <input
              id="task-date"
              type="date"
              value={taskDueDate}
              onChange={(e) => setTaskDueDate(e.target.value)}
            />

            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <button className="add-event-button" type="submit">
              Add Task
            </button>
          </form>
        

<div className="task-filters">
  {['All', 'Pending', 'Completed'].map((filter) => (
    <button
      key={filter}
      type="button"
      className={taskFilter === filter ? 'active-filter' : ''}
      onClick={() => setTaskFilter(filter)}
    >
      {filter === 'All' ? 'All Tasks' : filter}
    </button>
  ))}
</div>

<div className="task-list">
  <h3>My Task List</h3>

          {filteredTasks.length === 0 ? (
            <p className="empty-events">
  {tasks.length === 0
    ? 'No tasks yet. Add your first task!'
    : 'No tasks in this filter.'}
</p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-item" key={task.id}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <div className="task-details">
  {editingTaskId === task.id ? (
    <>
      <input
        type="text"
        value={editTaskTitle}
        onChange={(e) => setEditTaskTitle(e.target.value)}
        placeholder="Task name"
      />

      <input
        type="date"
        value={editTaskDueDate}
        onChange={(e) => setEditTaskDueDate(e.target.value)}
      />

      <button
        type="button"
        onClick={() => saveEditedTask(task.id)}
      >
        Save
      </button>

      <button
        type="button"
        onClick={() => {
          setEditingTaskId(null);
          setEditTaskTitle('');
          setEditTaskDueDate('');
        }}
      >
        Cancel
      </button>
    </>
  ) : (
    <>
      <strong className={task.completed ? 'completed-task' : ''}>
        {task.title}
      </strong>

      <div className="task-meta">
        <span>{task.dueDate || 'No due date'}</span>

        <span className={`priority-${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>
      </div>
    </>
  )}
</div>

                

                <button
  type="button"
  onClick={() => startEditingTask(task)}
>
  Edit
</button>

<button
  type="button"
  className="delete-event"
  onClick={() => deleteTask(task.id)}
>
  Delete
</button>
              </div>
            ))
          )}
        </div>
        </section>
        
        
        <section className="projects-workspace" id="projects" hidden={activeSection !== 'projects'}>
          <div className="projects-heading">
            <div>
              <h2>My Projects 📁</h2>
              <p>Plan, organize, and track your projects.</p>
            </div>
          </div>

          <form className="project-form" onSubmit={addProject}>
            <h3>+ Create a New Project</h3>

            <label htmlFor="project-name">Project name</label>
            <input
              id="project-name"
              type="text"
              placeholder="e.g. MG State Pro"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              required
            />

            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              placeholder="What is this project about?"
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            />

            <label htmlFor="project-status">Project status</label>
            <select
              id="project-status"
              value={projectStatus}
              onChange={(e) => setProjectStatus(e.target.value)}
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
            </select>

            <label htmlFor="project-start">Start date</label>
            <input
              id="project-start"
              type="date"
              value={projectStartDate}
              onChange={(e) => setProjectStartDate(e.target.value)}
            />

            <label htmlFor="project-deadline">Deadline</label>
            <input
              id="project-deadline"
              type="date"
              value={projectDeadline}
              onChange={(e) => setProjectDeadline(e.target.value)}
            />

            <button className="add-event-button" type="submit">
              Add Project
            </button>
          </form>

          <div className="project-list">
            <h3>My Project List</h3>

            {projects.length === 0 ? (
              <p className="empty-events">
                No projects yet. Create your first project!
              </p>
            ) : (
              projects.map((project) => (
                <div className="project-card" key={project.id}>
                  {editingProjectId === project.id ? (
                    <div className="project-edit-form">
                      <input
                        type="text"
                        value={editProjectName}
                        onChange={(e) => setEditProjectName(e.target.value)}
                        placeholder="Project name"
                      />

                      <textarea
                        value={editProjectDescription}
                        onChange={(e) => setEditProjectDescription(e.target.value)}
                        placeholder="Project description"
                      />

                      <select
                        value={editProjectStatus}
                        onChange={(e) => setEditProjectStatus(e.target.value)}
                      >
                        <option value="Planning">Planning</option>
                        <option value="In Progress">In Progress</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <label>Start date</label>
                      <input
                        type="date"
                        value={editProjectStartDate}
                        onChange={(e) => setEditProjectStartDate(e.target.value)}
                      />

                      <label>Deadline</label>
                      <input
                        type="date"
                        value={editProjectDeadline}
                        onChange={(e) => setEditProjectDeadline(e.target.value)}
                      />

                      <button
                        type="button"
                        onClick={() => saveEditedProject(project.id)}
                      >
                        Save
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingProjectId(null);
                          setEditProjectName('');
                          setEditProjectDescription('');
                          setEditProjectStatus('Planning');
                          setEditProjectStartDate('');
                          setEditProjectDeadline('');
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="project-card-header">
                        <h3>{project.name}</h3>
                        <span className="project-status">
                          {project.status}
                        </span>
                      </div>

                      <p>{project.description || 'No description added.'}</p>

                      <div className="project-dates">
                        <span>Start: {project.startDate || 'Not set'}</span>
                        <span>Deadline: {project.deadline || 'Not set'}</span>
                      </div>

                      <div className="project-actions">
                        <button
                          type="button"
                          onClick={() => startEditingProject(project)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-event"
                          onClick={() => deleteProject(project.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        
        
       
<section className="learning-workspace" id="learning" hidden={activeSection !== 'learning'}>
  <div className="learning-heading">
    <div>
      <h2>My Learning ✦</h2>
      <p>Build new skills and track your learning progress.</p>
    </div>
  </div>

  <form className="learning-form" onSubmit={addLearning}>
    <h3>+ Add a Learning Course</h3>

    <label htmlFor="learning-title">Course or skill name</label>
    <input
      id="learning-title"
      type="text"
      placeholder="e.g. Digital Marketing"
      value={learningTitle}
      onChange={(e) => setLearningTitle(e.target.value)}
      required
    />

    <label htmlFor="learning-description">Description</label>
    <textarea
      id="learning-description"
      placeholder="What do you want to learn?"
      value={learningDescription}
      onChange={(e) => setLearningDescription(e.target.value)}
    />

    <label htmlFor="learning-status">Learning status</label>
    <select
      id="learning-status"
      value={learningStatus}
      onChange={(e) => setLearningStatus(e.target.value)}
    >
      <option value="Not Started">Not Started</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>

    <button className="add-event-button" type="submit">
      Add Learning
    </button>
  </form>

  <div className="learning-list">
    <h3>My Learning List</h3>

    {learnings.length === 0 ? (
      <p className="empty-events">
        No learning courses yet. Add your first course!
      </p>
    ) : (
      learnings.map((learning) => (
        <div className="learning-card" key={learning.id}>
          {editingLearningId === learning.id ? (
            <div className="learning-edit-form">
              <input
                type="text"
                value={editLearningTitle}
                onChange={(e) => setEditLearningTitle(e.target.value)}
                placeholder="Course or skill name"
              />

              <textarea
                value={editLearningDescription}
                onChange={(e) =>
                  setEditLearningDescription(e.target.value)
                }
                placeholder="Description"
              />

              <select
                value={editLearningStatus}
                onChange={(e) => setEditLearningStatus(e.target.value)}
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <button
                type="button"
                onClick={() => saveEditedLearning(learning.id)}
              >
                Save
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditingLearningId(null);
                  setEditLearningTitle('');
                  setEditLearningDescription('');
                  setEditLearningStatus('Not Started');
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <div className="learning-card-header">
                <h3>{learning.title}</h3>
                <span className="learning-status">
                  {learning.status}
                </span>
              </div>

              <p>
                {learning.description || 'No description added.'}
              </p>

              <div className="learning-actions">
                <button
                  type="button"
                  onClick={() => startEditingLearning(learning)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-event"
                  onClick={() => deleteLearning(learning.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))
    )}
  </div>
</section>

       
        <footer>
          <strong>MG WorkFlow</strong>
          <span>Plan smarter. Work better. Achieve more.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
