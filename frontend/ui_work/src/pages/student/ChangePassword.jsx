import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../hooks/useAuth';
import { changeStudentPassword } from '../../services/api';

const ChangePassword = () => {
  const { completePasswordChange } = useAuth();
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setPasswords((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('The new passwords do not match');
      return;
    }

    setSaving(true);
    try {
      await changeStudentPassword(passwords);
      completePasswordChange();
      toast.success('Password changed successfully');
      navigate('/student/dashboard', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to change password');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f0e7] px-4 py-10 text-[#171715]">
      <section className="w-full max-w-md rounded-2xl border border-[#ded7ca] bg-[#fbf9f4] p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-900">
          <LockKeyhole aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
          Account security
        </p>
        <h1 className="mt-2 text-2xl font-bold">Change your temporary password</h1>
        <p className="mt-2 text-sm text-stone-600">
          Set a new password before continuing to your student portal.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">
            Current password
            <input
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              value={passwords.currentPassword}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-[#ded7ca] bg-white px-3 py-2.5"
            />
          </label>
          <label className="block text-sm font-medium">
            New password
            <input
              name="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={passwords.newPassword}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-[#ded7ca] bg-white px-3 py-2.5"
            />
          </label>
          <label className="block text-sm font-medium">
            Confirm new password
            <input
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={passwords.confirmPassword}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border border-[#ded7ca] bg-white px-3 py-2.5"
            />
          </label>
          <p className="text-xs text-stone-600">Use at least 8 characters.</p>
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-amber-700 px-4 py-3 font-semibold text-white transition hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Changing password...' : 'Change password'}
          </button>
        </form>
      </section>
    </main>
  );
};

export default ChangePassword;
