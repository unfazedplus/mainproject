import { useCallback, useEffect, useState } from 'react';
import ThemeWrapper from '../ThemeWrapper';
import { supabase } from '../../utils/supabase';
import type { AccountSettings } from '../../types/newsletter';
import type { Task } from '../types';
import { CheckCircle, Circle, Edit, Loader2, Trash2, Plus } from 'lucide-react';
import { ViewHeader } from './ViewHeader';
import { useToast } from '../../hooks/useToast';
import { ConfirmDialog } from '../ConfirmDialog';

type PendingConfirmation =
  | { type: 'delete'; taskId: string; taskTitle: string }
  | { type: 'clear'; count: number }
  | null;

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
  const { showToast } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation>(null);
  const [confirmingAction, setConfirmingAction] = useState(false);

  const fetchTasks = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch tasks:', error);
      showToast('Failed to load tasks.', 'error');
      setLoading(false);
      return;
    }

    const mapped: Task[] = (data || []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description || '',
      completed: row.completed,
    }));

    setTasks(mapped);
    setLoading(false);
  }, [showToast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleAddTask = async () => {
    if (!newTaskTitle.trim() || saving) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      showToast('You must be signed in to add a task.', 'warning');
      return;
    }

    setSaving(true);
    const { data, error } = await supabase
      .from('tasks')
      .insert({
        user_id: user.id,
        title: newTaskTitle,
        description: newTaskDescription,
        completed: false,
      })
      .select()
      .single();

    if (error) {
      console.error('Failed to add task:', error);
      showToast(`Failed to add the task: ${error.message}`, 'error');
      setSaving(false);
      return;
    }

    const newTask: Task = {
      id: data.id,
      title: data.title,
      description: data.description || '',
      completed: data.completed,
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle("");
    setNewTaskDescription("");
    setSaving(false);
    showToast('Task added.', 'success');
  };

  const handleUpdateTask = async () => {
    if (!editingTask || !editingTask.title.trim() || saving) return;

    setSaving(true);
    const { error } = await supabase
      .from('tasks')
      .update({
        title: editingTask.title,
        description: editingTask.description,
        updated_at: new Date().toISOString(),
      })
      .eq('id', editingTask.id);

    if (error) {
      console.error('Failed to update task:', error);
      showToast(`Failed to update the task: ${error.message}`, 'error');
      setSaving(false);
      return;
    }

    setTasks(tasks.map(task =>
      task.id === editingTask.id ? editingTask : task
    ));
    setEditingTask(null);
    setSaving(false);
    showToast('Task updated.', 'success');
  };

  const toggleTaskCompletion = async (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const { error } = await supabase
      .from('tasks')
      .update({ completed: !task.completed, updated_at: new Date().toISOString() })
      .eq('id', taskId);

    if (error) {
      console.error('Failed to update task:', error);
      showToast('Failed to update the task status.', 'error');
      return;
    }

    setTasks(tasks.map(t =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = async (taskId: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    if (error) {
      console.error('Failed to delete task:', error);
      showToast(`Failed to delete the task: ${error.message}`, 'error');
      return false;
    }

    setTasks(tasks.filter(task => task.id !== taskId));
    showToast('Task deleted.', 'success');
    return true;
  };

  const handleClearCompleted = async () => {
    const completedIds = tasks.filter(t => t.completed).map(t => t.id);
    if (completedIds.length === 0) return true;

    const { error } = await supabase
      .from('tasks')
      .delete()
      .in('id', completedIds);

    if (error) {
      console.error('Failed to clear completed tasks:', error);
      showToast(`Failed to clear completed tasks: ${error.message}`, 'error');
      return false;
    }

    setTasks(tasks.filter(task => !task.completed));
    showToast('Completed tasks cleared.', 'success');
    return true;
  };

  const confirmPendingAction = async () => {
    if (!pendingConfirmation || confirmingAction) return;

    setConfirmingAction(true);
    try {
      const succeeded = pendingConfirmation.type === 'delete'
        ? await deleteTask(pendingConfirmation.taskId)
        : await handleClearCompleted();

      if (succeeded) setPendingConfirmation(null);
    } finally {
      setConfirmingAction(false);
    }
  };

  return (
    <ThemeWrapper>
      <ViewHeader
        title="Task Manager"
        onBack={() => setCurrentView('home')}
        backLabel="Home"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Task manager</h1>
          <p className="page-description">Keep track of personal tasks and outstanding work.</p>
        </div>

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
              onClick={() => setPendingConfirmation({
                type: 'clear',
                count: tasks.filter((task) => task.completed).length,
              })}
            >
              Clear Completed
            </button>
          )}
        </div>

        <div className="app-card mb-4 p-4 sm:mb-6 sm:p-6">
          <h3 className="text-lg font-semibold text-ink mb-4">
            {editingTask ? 'Edit Task' : 'Add New Task'}
          </h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (editingTask) {
              handleUpdateTask();
            } else {
              handleAddTask();
            }
          }} className="space-y-4">
            <input
              type="text"
              className="app-input px-4 py-3"
              placeholder="Task Title"
              value={editingTask ? editingTask.title : newTaskTitle}
              onChange={(e) => editingTask
                ? setEditingTask({...editingTask, title: e.target.value})
                : setNewTaskTitle(e.target.value)
              }
              required
            />
            <textarea
              className="app-input px-4 py-3"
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
                disabled={saving}
                className="btn-primary px-6 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                ) : editingTask ? (
                  'Update Task'
                ) : (
                  <><Plus className="h-4 w-4" /> Add Task</>
                )}
              </button>
              {editingTask && (
                <button
                  type="button"
                  className="btn-secondary px-6"
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="app-card p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-ink mb-4">
            Tasks ({filteredTasks.length})
          </h3>
          {loading ? (
            <p className="text-ink-secondary text-center py-8">Loading tasks...</p>
          ) : filteredTasks.length > 0 ? (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 transition-colors sm:gap-3 sm:p-4 ${
                    task.completed
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                      : 'bg-surface-secondary border-line'
                  }`}
                >
                  <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className="mt-1 text-ink-secondary hover:text-orange-500 transition-colors"
                  >
                    {task.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </button>
                  <div className="flex-1">
                    <h4 className={`font-medium ${task.completed ? 'line-through text-ink-muted' : 'text-ink'}`}>
                      {task.title}
                    </h4>
                    {task.description && (
                      <p className={`text-sm mt-1 ${task.completed ? 'line-through text-ink-muted' : 'text-ink-secondary'}`}>
                        {task.description}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingTask(task)}
                      className="p-2 text-ink-secondary hover:text-orange-500 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPendingConfirmation({
                        type: 'delete',
                        taskId: task.id,
                        taskTitle: task.title,
                      })}
                      className="p-2 text-ink-secondary hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-ink-secondary text-center py-8">
              {filter === "all"
                ? "No tasks found. Add a new task to get started!"
                : `No ${filter} tasks found.`}
            </p>
          )}
        </div>
      </main>

      <ConfirmDialog
        open={pendingConfirmation !== null}
        title={pendingConfirmation?.type === 'clear' ? 'Clear completed tasks?' : 'Delete this task?'}
        description={pendingConfirmation?.type === 'clear'
          ? `This will permanently remove ${pendingConfirmation.count} completed task${pendingConfirmation.count === 1 ? '' : 's'}.`
          : `“${pendingConfirmation?.taskTitle || 'This task'}” will be permanently removed.`
        }
        confirmLabel={pendingConfirmation?.type === 'clear' ? 'Clear Tasks' : 'Delete Task'}
        destructive
        isLoading={confirmingAction}
        onConfirm={confirmPendingAction}
        onCancel={() => setPendingConfirmation(null)}
      />
    </ThemeWrapper>
  );
}

export default TaskManagerView;
