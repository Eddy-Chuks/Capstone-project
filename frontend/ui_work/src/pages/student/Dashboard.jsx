import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, CreditCard, Loader2, Camera } from 'lucide-react';
import { toast } from 'sonner';
import { getAnnouncements, getMyStudentData, uploadStudentPhoto } from '../../services/api';

const StudentDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState(null);
  const [profileError, setProfileError] = useState('');
  const [profileRetry, setProfileRetry] = useState(0);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [announcementError, setAnnouncementError] = useState('');
  const photoInputRef = useRef(null);

  const handlePhotoError = () => {
    setStudent((current) => current ? { ...current, photoUrl: null } : current);
  };

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      setLoading(true);
      try {
        const data = await getMyStudentData();
        if (!active) return;
        setStudent({
          ...data,
          name: data.name || data.fullName,
          class: data.class || data.classAssigned?.fullClassName || data.classAssigned?.name || '-',
          feeStatus: data.feeStatus || 'Pending',
        });
        setProfileError('');
      } catch (error) {
        console.error('Failed to load student profile:', error);
        if (active) setProfileError('Your student profile could not be loaded. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    const loadAnnouncements = async () => {
      try {
        const announcementList = await getAnnouncements();
        if (active) {
          setAnnouncements(announcementList);
          setAnnouncementError('');
        }
      } catch (error) {
        console.error('Failed to load student announcements:', error);
        if (active) setAnnouncementError('Announcements are temporarily unavailable.');
      }
    };

    loadProfile();
    loadAnnouncements();
    return () => {
      active = false;
    };
  }, [profileRetry]);

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const result = await uploadStudentPhoto(file);
      setStudent((current) => ({ ...current, photoUrl: result.photoUrl }));
      toast.success('Photo updated');
    } catch {
      toast.error('Photo upload failed');
    } finally {
      setUploadingPhoto(false);
      event.target.value = '';
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-emerald-400" /></div>;
  if (profileError || !student) {
    return (
      <div className="mx-auto flex min-h-[40vh] max-w-lg flex-col items-center justify-center gap-4 text-center">
        <p role="alert" className="text-slate-600">{profileError || 'Student profile is unavailable.'}</p>
        <button
          type="button"
          onClick={() => setProfileRetry((attempt) => attempt + 1)}
          className="rounded-lg bg-[#171715] px-4 py-2 text-sm font-semibold text-[#fbf9f4]"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div className="student-dashboard-welcome p-5 sm:p-8 rounded-2xl border">
        <span className="text-emerald-400 text-xs font-mono uppercase">{student.term}</span>
        <div className="flex min-w-0 items-center gap-3 sm:gap-4 mt-2">
          <div className="student-profile-avatar relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full overflow-hidden bg-emerald-500/20 flex items-center justify-center">
            {student.photoUrl ? <img src={student.photoUrl} alt={`${student.name}'s profile`} onError={handlePhotoError} className="w-full h-full object-cover" /> : <Camera className="w-6 h-6 text-emerald-400" />}
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              disabled={uploadingPhoto}
              aria-label="Update profile picture"
              className="absolute bottom-0 right-0 rounded-full bg-amber-400 p-1.5 text-slate-950 shadow disabled:opacity-60"
            >
              {uploadingPhoto ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Camera className="h-3.5 w-3.5" />}
            </button>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoChange}
              className="hidden"
              tabIndex={-1}
            />
          </div>
          <div className="min-w-0"><h1 className="student-dashboard-welcome-title text-2xl sm:text-3xl font-serif font-bold break-words">Welcome back, {student.name}</h1></div>
        </div>
        <p className="text-slate-400 text-sm mt-2">Class: {student.class} | Attendance: {student.attendanceRate}%</p>
        <Link to="/student/invoices" className="inline-flex mt-3 text-emerald-400 hover:text-emerald-300 text-sm font-semibold">Fee status: {student.feeStatus || 'Pending'} · View invoices</Link>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link to="/student/report-card" className="p-6 rounded-xl bg-slate-900/70 border-slate-800/80"><BookOpen className="w-6 h-6 text-emerald-400 mb-3" /><h3 className="font-bold text-white">View Report Card</h3></Link>
        <Link to="/student/attendance" className="p-6 rounded-xl bg-slate-900/70 border-slate-800/80"><CalendarDays className="w-6 h-6 text-emerald-400 mb-3" /><h3 className="font-bold text-white">Attendance Log</h3></Link>
        <Link to="/student/invoices" className="p-6 rounded-xl bg-slate-900/70 border-slate-800/80"><CreditCard className="w-6 h-6 text-emerald-400 mb-3" /><h3 className="font-bold text-white">Fee Status</h3></Link>
      </div>

      <section className="rounded-xl bg-slate-900/70 border border-slate-800/80 p-6">
        <h2 className="text-lg font-serif font-bold text-white">School Announcements</h2>
        {announcementError ? (
          <p role="status" className="text-sm text-slate-400 mt-3">{announcementError}</p>
        ) : announcements.length === 0 ? (
          <p className="text-sm text-slate-400 mt-3">No announcements available.</p>
        ) : (
          <div className="space-y-4 mt-4">
            {announcements.slice(0, 5).map((announcement) => (
              <article key={announcement._id} className="border-b border-slate-800 pb-3 last:border-0">
                <h3 className="font-semibold text-white">{announcement.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{announcement.message}</p>
                <time className="text-xs text-slate-500">{new Date(announcement.createdAt).toLocaleDateString()}</time>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
export default StudentDashboard;