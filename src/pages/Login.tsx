import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Lock, Loader2 } from 'lucide-react';
import BreathingCanvas from '@/components/BreathingCanvas';
import Navigation from '@/components/Navigation';

export default function Login() {
  const navigate = useNavigate();
  const [patientId, setPatientId] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ patientId?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { patientId?: string; password?: string } = {};
    if (!patientId.trim()) newErrors.patientId = 'Patient ID is required';
    if (!password.trim()) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F5F0' }}>
      <Navigation />
      <main className="pt-[72px] min-h-screen flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[900px] flex rounded-2xl overflow-hidden shadow-xl">
          {/* Left Panel */}
          <div
            className="hidden md:flex md:w-[40%] relative flex-col items-center justify-center p-12 text-center"
            style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)' }}
          >
            <div className="absolute inset-0">
              <BreathingCanvas variant="mini" />
            </div>
            <div className="relative z-10">
              <Link to="/" className="font-display text-2xl font-bold text-white block mb-6">
                Physiobot
              </Link>
              <Lock size={48} className="mx-auto mb-4" style={{ color: 'rgba(255,255,255,0.8)' }} />
              <h2 className="font-display text-2xl font-semibold text-white mb-3">
                Patient Portal
              </h2>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Access your treatment plan, track progress, and manage appointments.
              </p>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="w-full md:w-[60%] bg-white p-8 sm:p-12">
            <h3
              className="font-body text-2xl font-semibold mb-2"
              style={{ color: '#0F4C5C' }}
            >
              Sign In
            </h3>
            <p className="text-sm mb-8" style={{ color: '#5C7A6B' }}>
              Enter your Patient ID and Password provided by the clinic.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block font-body text-sm font-medium mb-1.5"
                  style={{ color: '#0F4C5C' }}
                >
                  Patient ID
                </label>
                <input
                  type="text"
                  placeholder="e.g., PB-2025-001"
                  value={patientId}
                  onChange={(e) => {
                    setPatientId(e.target.value);
                    if (errors.patientId) setErrors({ ...errors, patientId: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all duration-300 focus:ring-2"
                  style={{
                    borderColor: errors.patientId ? '#FAACA8' : '#D4E4D5',
                    color: '#0F4C5C',
                  }}
                />
                {errors.patientId && (
                  <p className="text-xs mt-1" style={{ color: '#FAACA8' }}>{errors.patientId}</p>
                )}
              </div>

              <div>
                <label
                  className="block font-body text-sm font-medium mb-1.5"
                  style={{ color: '#0F4C5C' }}
                >
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: undefined });
                  }}
                  className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all duration-300 focus:ring-2"
                  style={{
                    borderColor: errors.password ? '#FAACA8' : '#D4E4D5',
                    color: '#0F4C5C',
                  }}
                />
                {errors.password && (
                  <p className="text-xs mt-1" style={{ color: '#FAACA8' }}>{errors.password}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full font-body text-sm font-semibold text-white py-3.5 rounded-lg transition-all duration-300 hover:bg-[#0F4C5C] disabled:opacity-70 flex items-center justify-center gap-2"
                style={{ backgroundColor: '#7A9E7E' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <span
                className="text-xs font-medium cursor-pointer transition-colors hover:underline"
                style={{ color: '#7A9E7E' }}
              >
                Forgot Password?
              </span>
            </div>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px" style={{ backgroundColor: '#D4E4D5' }} />
              <span className="text-xs font-medium" style={{ color: '#5C7A6B' }}>or</span>
              <div className="flex-1 h-px" style={{ backgroundColor: '#D4E4D5' }} />
            </div>

            <div className="text-center">
              <span
                className="font-body text-sm font-medium cursor-pointer transition-colors hover:underline"
                style={{ color: '#0F4C5C' }}
              >
                Request Patient Account
              </span>
            </div>

            <p className="mt-6 text-xs text-center" style={{ color: '#5C7A6B' }}>
              Patient IDs are issued at the clinic after your first visit. Contact us at{' '}
              <a href="tel:+91522XXXXXX" className="font-medium" style={{ color: '#7A9E7E' }}>
                +91 522-XXX-XXXX
              </a>{' '}
              for assistance.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
