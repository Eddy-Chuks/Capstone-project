import { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, CalendarDays, BookOpen, Receipt, UserPlus,
  LogOut, Menu, X, Bell, School, Megaphone, Users,
  ClipboardList, UserRoundCheck, ChevronRight
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getAnnouncements } from '../services/api';

const adminMenu = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Add Student', icon: UserPlus, path: '/admin/add-student' },
  { name: 'Students', icon: Users, path: '/admin/students' },
  { name: 'Classes', icon: School, path: '/admin/classes' },
  { name: 'Admissions', icon: UserRoundCheck, path: '/admin/admissions' },
  { name: 'Attendance', icon: CalendarDays, path: '/admin/attendance' },
  { name: 'Grades', icon: BookOpen, path: '/admin/grades' },
  { name: 'Invoices', icon: Receipt, path: '/admin/invoices' },
  { name: 'Visits', icon: ClipboardList, path: '/admin/visits' },
  { name: 'Announcements', icon: Megaphone, path: '/admin/announcements' },
];

const studentMenu = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
  { name: 'Report Card', icon: BookOpen, path: '/student/report-card' },
  { name: 'Attendance', icon: CalendarDays, path: '/student/attendance' },
  { name: 'Invoices', icon: Receipt, path: '/student/invoices' },
];

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [announcementError, setAnnouncementError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const requiredRole = location.pathname.includes('/admin') ? 'admin' : 'student';
  const notificationStorageKey = `portalReadAnnouncements:${user?.id || user?.email || requiredRole}`;
  const hasRequiredRole = user?.role?.toLowerCase() === requiredRole;
  const [readAnnouncementIds, setReadAnnouncementIds] = useState(() => {
    try {
      const savedIds = JSON.parse(localStorage.getItem(notificationStorageKey) || '[]');
      return Array.isArray(savedIds) ? savedIds : [];
    } catch (error) {
      console.error('Failed to load read announcement state:', error);
      return [];
    }
  });

  useEffect(() => {
    if (!user?.id || !hasRequiredRole) return undefined;

    let active = true;
    const loadAnnouncements = async () => {
      try {
        const results = await getAnnouncements();
        if (active) {
          setAnnouncements(results);
          setAnnouncementError('');
        }
      } catch (error) {
        console.error('Failed to load announcements:', error);
        if (active) setAnnouncementError('Announcements could not be loaded. Please try again later.');
      }
    };

    loadAnnouncements();
    const intervalId = window.setInterval(loadAnnouncements, 30000);
    window.addEventListener('focus', loadAnnouncements);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', loadAnnouncements);
    };
  }, [hasRequiredRole, user?.id]);

  const unreadAnnouncements = announcements.filter(
    (announcement) => !readAnnouncementIds.includes(String(announcement._id)),
  );
  const markAnnouncementsRead = () => {
    const nextIds = [...new Set([
      ...readAnnouncementIds,
      ...announcements.map((announcement) => String(announcement._id)),
    ])];
    setReadAnnouncementIds(nextIds);
    try {
      localStorage.setItem(notificationStorageKey, JSON.stringify(nextIds));
    } catch (error) {
      console.error('Failed to save read announcement state:', error);
    }
  };

  if (!user || !hasRequiredRole) {
    return <Navigate to="/login" replace />;
  }

  const menu = requiredRole === 'admin' ? adminMenu : studentMenu;
  const handleLogout = () => {
    logout();
    setSidebarOpen(false);
    navigate('/login', { replace: true });
  };
  const activeItem = menu.find((item) => location.pathname === item.path) || menu[0];
  const initials = user?.name
    ?.split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'U';

  return (
    <div className="portal-shell flex min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px] z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`portal-sidebar fixed lg:relative z-50 w-[260px] h-dvh lg:h-screen bg-[#1E3A8A] text-white flex flex-col transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 shadow-xl lg:shadow-none`}>
        <div className="h-[76px] shrink-0 px-5 flex items-center border-b border-white/10">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center font-serif font-bold text-[#F59E0B] text-xl">E</div>
            <div className="min-w-0">
              <p className="font-serif font-bold text-[15px] tracking-[0.08em] truncate">EDDY'S COLLEGE</p>
              <p className="text-[9px] tracking-[0.18em] text-blue-100/65 uppercase mt-0.5">{requiredRole === 'admin' ? 'Admin Console' : 'Academy Portal'}</p>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden p-2 rounded-lg hover:bg-white/10" aria-label="Close navigation"><X className="w-5 h-5" /></button>
        </div>

        <div className="px-4 pt-6 pb-3">
          <p className="px-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-blue-100/50">
            {requiredRole === 'admin' ? 'Administration' : 'Student navigation'}
          </p>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-5">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => {
                  setSidebarOpen(false);
                  setNotificationsOpen(false);
                }}
                className={`group relative flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-blue-50/72 hover:text-white hover:bg-white/8'}`}
              >
                <item.icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-[#B45309]' : 'text-blue-100/60 group-hover:text-[#F59E0B]'}`} />
                <span>{item.name}</span>
                {isActive && <ChevronRight className="ml-auto w-4 h-4 text-[#B45309]" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Log out"
            className="w-full min-h-[60px] rounded-xl bg-[#fbf9f4] border border-[#ded7ca] p-3 flex items-center justify-center gap-2.5 text-[#292824] text-sm font-bold shadow-sm transition duration-200 hover:bg-[#e9e1d2] hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#292824]"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 flex flex-col min-h-screen">
        <header className="portal-header sticky top-0 z-30 h-[72px] shrink-0 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-7 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="Open navigation"><Menu className="w-5 h-5" /></button>
            <div className="min-w-0">
              <p className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{requiredRole === 'admin' ? 'Administration' : 'Student Portal'}</p>
              <h1 className="text-lg font-semibold text-slate-800 truncate">{activeItem.name}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {requiredRole === 'admin' && (
              <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-100 text-[#B45309] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" /> First Term
              </span>
            )}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  const shouldOpen = !notificationsOpen;
                  setNotificationsOpen(shouldOpen);
                  if (shouldOpen) markAnnouncementsRead();
                }}
                className="relative w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-[#B45309] hover:bg-amber-50 transition"
                aria-label={unreadAnnouncements.length
                  ? `Notifications, ${unreadAnnouncements.length} unread announcements`
                  : 'Notifications'}
                aria-expanded={notificationsOpen}
                aria-controls="portal-announcements"
              >
                <Bell className="w-4 h-4 mx-auto" />
                {unreadAnnouncements.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 rounded-full bg-rose-600 px-1 text-[10px] font-bold leading-4 text-white">
                    {unreadAnnouncements.length > 9 ? '9+' : unreadAnnouncements.length}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    id="portal-announcements"
                    role="region"
                    aria-label="Announcements"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#ded7ca] bg-[#fbf9f4] text-[#292824] shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-[#ded7ca] px-4 py-3">
                      <h2 className="text-sm font-bold">Announcements</h2>
                      {unreadAnnouncements.length > 0 && (
                        <span className="text-xs text-[#777268]">{unreadAnnouncements.length} new</span>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {announcementError && (
                        <p role="alert" className="px-4 py-3 text-sm text-rose-700">{announcementError}</p>
                      )}
                      {!announcementError && announcements.length === 0 && (
                        <p className="px-4 py-5 text-sm text-[#777268]">No announcements yet.</p>
                      )}
                      {announcements.map((announcement) => (
                        <article key={announcement._id} className="border-b border-[#ded7ca] px-4 py-3 last:border-0">
                          <h3 className="text-sm font-semibold">{announcement.title}</h3>
                          <p className="mt-1 whitespace-pre-wrap text-sm text-[#555148]">{announcement.message}</p>
                          <time className="mt-2 block text-xs text-[#777268]">
                            {new Date(announcement.createdAt).toLocaleDateString()}
                          </time>
                        </article>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-xs font-semibold">{initials}</div>
              <div className="max-w-[150px]">
                <p className="text-xs font-semibold text-slate-700 truncate">{user?.name}</p>
                <p className="text-[10px] text-slate-400 capitalize">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="portal-main min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1600px] mx-auto"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}
