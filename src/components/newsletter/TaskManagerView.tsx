import { useState, useEffect } from 'react';
import { Header } from './Header';
import ThemeWrapper from '../ThemeWrapper';
import type { AccountSettings } from '../../types/newsletter';
import type { Task } from '../types';
import { CheckCircle, Circle, Edit, Trash2, Plus, ArrowLeft } from 'lucide-react';

interface TaskManagerViewProps {
  setCurrentView: (view: string) => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function TaskManagerView({ 
  setCurrentView,
  accountSettings,
  setAccountSettings
}: TaskManagerViewProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(storedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    
    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      description: newTaskDescription,
      completed: false,
    };
    
    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setNewTaskDescription("");
  };

  const handleUpdateTask = () => {
    if (!editingTask || !editingTask.title.trim()) return;
    
    setTasks(tasks.map(task => 
      task.id === editingTask.id ? editingTask : task
    ));
    setEditingTask(null);
  };

  const toggleTaskCompletion = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter(task => task.id !== taskId));
    }
  };

  const handleClearCompleted = () => {
    if (window.confirm("Are you sure you want to clear all completed tasks?")) {
      setTasks(tasks.filter(task => !task.completed));
    }
  };

  return (
    <ThemeWrapper>
      <Header 
        showProfile={false}
        setShowProfile={() => {}}
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
        searchQuery=""
        setSearchQuery={() => {}}
      />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <button 
            className="mb-4 p-2 sm:p-2.5 rounded-xl bg-surface-secondary hover:bg-orange-100 dark:hover:bg-orange-900/30 text-ink-secondary hover:text-orange-500 transition-all duration-200 shadow-custom" aria-label="Back to Home"
            onClick={() => setCurrentView('home')}
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <h1 className="text-3xl font-bold text-ink text-center">Task Manager</h1>
        </div>
        
        {/* Filter Buttons */}
        <div className="mb-6 flex flex-wrap gap-2 justify-center">
          {(['all', 'active', 'completed'] as const).map((filterType) => (
            <button 
              key={filterType}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === filterType 
                  ? 'bg-orange-500 text-white' 
                  : 'bg-surface-secondary text-ink hover:bg-surface-tertiary border border-line'
              }`}
              onClick={() => setFilter(filterType)}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
          {tasks.some(task => task.completed) && (
            <button 
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              onClick={handleClearCompleted}
            >
              Clear Completed
            </button>
          )}
        </div>
        
        {/* Add/Edit Task Form */}
        <div className="bg-surface border border-line rounded-xl p-6 mb-8 shadow-custom text-center">
          <h3 className="text-lg font-semibold text-ink mb-4">
            {editingTask ? 'Edit Task' : 'Add New Task'}
          </h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            editingTask ? handleUpdateTask() : handleAddTask();
          }} className="space-y-4">
            <input
              type="text"
              className="w-full px-4 py-3 border border-line rounded-lg bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
              placeholder="Task Title"
              value={editingTask ? editingTask.title : newTaskTitle}
              onChange={(e) => editingTask 
                ? setEditingTask({...editingTask, title: e.target.value})
                : setNewTaskTitle(e.target.value)
              }
              required
            />
            <textarea
              className="w-full px-4 py-3 border border-line rounded-lg bg-surface-secondary text-ink focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
              placeholder="Task Description"
              value={editingTask ? editingTask.description : newTaskDescription}
              onChange={(e) => editingTask
                ? setEditingTask({...editingTask, description: e.target.value})
                : setNewTaskDescription(e.target.value)
              }
              rows={3}
            />
            <div className="flex gap-3 justify-center">
              <button 
                type="submit" 
                className="flex items-center gap-2 px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
              >
                {editingTask ? 'Update Task' : <><Plus className="w-4 h-4" /> Add Task</>}
              </button>
              {editingTask && (
                <button 
                  type="button" 
                  className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        
        {/* Task List */}
        <div className="bg-surface border border-line rounded-xl p-6 shadow-custom">
          <h3 className="text-lg font-semibold text-ink mb-4">
            Tasks ({filteredTasks.length})
          </h3>
          {filteredTasks.length > 0 ? (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <div 
                  key={task.id} 
                  className={`flex items-start gap-3 p-4 border rounded-lg transition-colors ${
                    task.completed 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                      : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                  }`}
                >
                  <button 
                    onClick={() => toggleTaskCompletion(task.id)}
                    className="mt-1 text-ink-500 hover:text-ink-600 transition-colors"
                  >
                    {task.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </button>
                  <div className="flex-1">
                    <h4 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                      {task.title}
                    </h4>
                    {task.description && (
                      <p className={`text-sm mt-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-600 dark:text-gray-400'}`}>
                        {task.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingTask(task)}
                      className="p-2 text-gray-500 hover:text-ink-500 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              {filter === "all" 
                ? "No tasks found. Add a new task to get started!" 
                : `No ${filter} tasks found.`}
            </p>
          )}
        </div>
      </div>
    </ThemeWrapper>
  );
}

export default TaskManagerView;