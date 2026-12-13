import { useEffect, useState } from 'react';
import { Check, Loader2, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import TableSkeleton from '../../components/ui/TableSkeleton';
import { deleteAdmission, getAdmissions, updateAdmissionStatus } from '../../services/api';

const AdminAdmissions = () => {
  const [admissions, setAdmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const getClassName = (classApplying) => {
    if (!classApplying) return '—';
    if (typeof classApplying === 'string') return classApplying;
    return classApplying.fullClassName || classApplying.name || '—';
  };

  useEffect(() => {
    const loadAdmissions = async () => {
      try {
        const result = await getAdmissions();
        const records = result?.data?.admissions || result?.data || result?.admissions || result;
        setAdmissions(Array.isArray(records) ? records : []);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Unable to load admissions');
      } finally {
        setLoading(false);
      }
    };

    loadAdmissions();
  }, []);

  const handleStatusChange = async (admission, status) => {
    setActionId(admission._id);
    const apiStatus = status === 'approved' ? 'Approved' : 'Rejected';
    try {
      await updateAdmissionStatus(admission._id, apiStatus);
      setAdmissions((current) =>
        current.map((item) => item._id === admission._id ? { ...item, status: apiStatus } : item),
      );
      toast.success(`Application ${status}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update application');
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (admission) => {
    if (!window.confirm(`Delete the application for ${admission.fullName || 'this applicant'}?`)) return;

    setActionId(admission._id);
    try {
      await deleteAdmission(admission._id);
      setAdmissions((current) => current.filter((item) => item._id !== admission._id));
      toast.success('Application deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete application');
    } finally {
      setActionId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800/80 pb-6">
        <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">Enrollment</span>
        <h1 className="text-3xl font-serif font-bold text-white mt-1">Admission Applications</h1>
        <p className="text-sm text-slate-400 mt-1">Review and manage submitted student applications.</p>
      </div>

      <div className="bg-blue-950/60 border border-slate-800/80 rounded-xl overflow-x-auto">
        {loading ? <TableSkeleton rows={5} cols={6} /> : (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900/70 text-slate-400">
              <tr>
                <th className="p-4 font-semibold">Applicant</th>
                <th className="p-4 font-semibold">Parent / Contact</th>
                <th className="p-4 font-semibold">Class</th>
                <th className="p-4 font-semibold">Submitted</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admissions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400">No admission applications found.</td>
                </tr>
              ) : admissions.map((admission) => {
                const status = (admission.status || 'Pending').toLowerCase();
                const busy = actionId === admission._id;

                return (
                  <tr key={admission._id} className="border-b border-slate-800/60 last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="admin-admission-applicant-avatar relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-800 text-xs font-semibold text-slate-300">
                          <span>{(admission.fullName || 'A').trim().charAt(0).toUpperCase()}</span>
                          {admission.applicantPhoto && (
                            <img
                              src={admission.applicantPhoto}
                              alt={`${admission.fullName || 'Applicant'} profile`}
                              onError={(event) => { event.currentTarget.style.display = 'none'; }}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{admission.fullName || 'Unnamed applicant'}</p>
                          <p className="text-xs text-slate-400">{admission.email || 'No email provided'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-slate-200">{admission.parentName || '—'}</p>
                      <p className="text-xs text-slate-400">{admission.phone || '—'}</p>
                    </td>
                    <td className="p-4 text-slate-300">{getClassName(admission.classApplying)}</td>
                    <td className="p-4 text-slate-300">
                      {admission.createdAt ? new Date(admission.createdAt).toLocaleDateString('en-NG') : '—'}
                    </td>
                    <td className="p-4">
                      <span className={`capitalize ${status === 'approved' ? 'text-emerald-400' : status === 'rejected' ? 'text-rose-400' : 'text-amber-400'}`}>
                        {status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        {status === 'pending' && (
                          <>
                            <button
                              type="button"
                              title="Approve application"
                              disabled={busy}
                              onClick={() => handleStatusChange(admission, 'approved')}
                              className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 disabled:opacity-50"
                            >
                              {busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                            </button>
                            <button
                              type="button"
                              title="Reject application"
                              disabled={busy}
                              onClick={() => handleStatusChange(admission, 'rejected')}
                              className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 disabled:opacity-50"
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          title="Delete application"
                          disabled={busy}
                          onClick={() => handleDelete(admission)}
                          className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminAdmissions;
