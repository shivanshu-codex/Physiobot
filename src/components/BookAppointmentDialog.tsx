import { useState } from 'react';
import { Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookAppointmentDialog({ open, onOpenChange }: Props) {
  const [form, setForm] = useState({ initials: '', problem: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Appointment request:', form);
    setSubmitted(true);
  };

  const handleClose = (val: boolean) => {
    onOpenChange(val);
    if (!val) {
      setTimeout(() => {
        setForm({ initials: '', problem: '' });
        setSubmitted(false);
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <Calendar size={20} style={{ color: '#7A9E7E' }} />
            <DialogTitle
              className="font-display text-xl font-semibold"
              style={{ color: '#0F4C5C' }}
            >
              Book an Appointment
            </DialogTitle>
          </div>
          <DialogDescription style={{ color: '#5C7A6B' }}>
            Fill in your details and we'll confirm your slot at Physiobot Clinic.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-6 text-center">
            <div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full"
              style={{ backgroundColor: '#D4E4D5' }}
            >
              <Calendar size={24} style={{ color: '#7A9E7E' }} />
            </div>
            <p className="font-display text-lg font-semibold" style={{ color: '#0F4C5C' }}>
              Request Received!
            </p>
            <p className="mt-2 text-sm" style={{ color: '#5C7A6B' }}>
              Thank you, {form.initials}. Our team will reach out shortly to confirm your appointment.
            </p>
            <button
              onClick={() => handleClose(false)}
              className="mt-6 font-body text-sm font-semibold text-white px-8 py-3 rounded-full transition-all duration-300 hover:opacity-90"
              style={{ backgroundColor: '#7A9E7E' }}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div>
              <label
                htmlFor="initials"
                className="block font-body text-sm font-medium mb-1.5"
                style={{ color: '#0F4C5C' }}
              >
                Your Initials / Name
              </label>
              <input
                id="initials"
                type="text"
                placeholder="e.g. R.K. or Rahul Kumar"
                value={form.initials}
                onChange={(e) => setForm({ ...form, initials: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2"
                style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
                required
              />
            </div>

            <div>
              <label
                htmlFor="problem"
                className="block font-body text-sm font-medium mb-1.5"
                style={{ color: '#0F4C5C' }}
              >
                Briefly describe your problem
              </label>
              <textarea
                id="problem"
                placeholder="e.g. Lower back pain for 2 weeks, difficulty walking..."
                value={form.problem}
                onChange={(e) => setForm({ ...form, problem: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border text-sm outline-none transition-all focus:ring-2 resize-none"
                style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full font-body text-sm font-semibold text-white py-3.5 rounded-full transition-all duration-300 hover:opacity-90 mt-2"
              style={{ backgroundColor: '#7A9E7E' }}
            >
              Confirm Appointment Request
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
