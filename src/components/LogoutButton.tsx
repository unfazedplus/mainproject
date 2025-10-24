import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const { supabase } = await import('../utils/supabase');
      await supabase.auth.signOut();
      navigate('/landing');
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/landing'); // Navigate anyway
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
    >
      <LogOut className="w-4 h-4" />
      <span>Logout</span>
    </button>
  );
}