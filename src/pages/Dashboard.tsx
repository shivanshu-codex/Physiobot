import { useState } from 'react';
import { Link } from 'react-router';
import {
  Calendar, Download, ChevronDown, ChevronUp,
  FileText, Video, CheckCircle2, Clock, MessageCircle,
  TrendingDown, Send, LogOut, AlertCircle,
} from 'lucide-react';
import Navigation from '@/components/Navigation';

// Demo data
const demoData = {
  patient: {
    name: 'Vikram',
    fullName: 'Vikram Singh',
    id: 'PB-2025-0847',
    lastVisit: '18 June 2025',
    condition: 'ACL Rehabilitation',
  },
  progress: {
    percent: 75,
    sessionsCompleted: 12,
    totalSessions: 16,
  },
  painTrend: [
    { session: 1, level: 8 }, { session: 2, level: 7 }, { session: 3, level: 7 },
    { session: 4, level: 6 }, { session: 5, level: 6 }, { session: 6, level: 5 },
    { session: 7, level: 5 }, { session: 8, level: 4 }, { session: 9, level: 4 },
    { session: 10, level: 3 }, { session: 11, level: 3 }, { session: 12, level: 3 },
  ],
  nextAppointment: {
    date: 'Saturday, 21 June 2025',
    time: '10:00 AM',
    session: 13,
    title: 'Advanced Strengthening',
  },
  timeline: [
    {
      id: 12,
      date: '18 June 2025',
      title: 'Manual Therapy + Exercise Progression',
      notes: 'Knee flexion improved to 125 degrees. Continued strengthening exercises.',
      status: 'completed' as const,
    },
    {
      id: 11,
      date: '16 June 2025',
      title: 'Gait Assessment',
      notes: 'Walking pattern normalized. Recommended transition to outdoor walking.',
      status: 'completed' as const,
    },
    {
      id: 10,
      date: '14 June 2025',
      title: 'Strength Testing',
      notes: 'Quadriceps strength at 85% of unaffected leg. Good progress.',
      status: 'completed' as const,
    },
    {
      id: 13,
      date: '21 June 2025',
      title: 'Advanced Strengthening',
      notes: '',
      status: 'upcoming' as const,
    },
    {
      id: 14,
      date: '24 June 2025',
      title: 'Functional Training',
      notes: '',
      status: 'upcoming' as const,
    },
  ],
  exerciseLog: [
    { date: '18 Jun', exercise: 'Straight Leg Raises', sets: 3, reps: '15', pain: '2/10', notes: 'Good form' },
    { date: '18 Jun', exercise: 'Hamstring Curls', sets: 3, reps: '12', pain: '3/10', notes: 'Slight discomfort' },
    { date: '16 Jun', exercise: 'Heel Slides', sets: 3, reps: '20', pain: '1/10', notes: 'Smooth motion' },
    { date: '16 Jun', exercise: 'Mini Squats', sets: 2, reps: '10', pain: '3/10', notes: 'Improving depth' },
    { date: '14 Jun', exercise: 'Step-ups', sets: 2, reps: '12', pain: '4/10', notes: 'Need support' },
  ],
  messages: [
    { from: 'clinic', text: 'Welcome to your patient portal! You can track your progress and communicate with your physiotherapist here.', time: '10 Jun, 9:00 AM' },
    { from: 'patient', text: 'Thank you! I have been doing the home exercises regularly. When should I increase the intensity?', time: '12 Jun, 3:45 PM' },
    { from: 'clinic', text: 'Great to hear! Dr. Sharma will assess your progress in the next session and update your exercise program accordingly. Keep it up!', time: '12 Jun, 5:20 PM' },
    { from: 'clinic', text: 'Your progress this week has been excellent. Please continue with the home exercises and we will advance your program on Saturday.', time: '18 Jun, 6:00 PM' },
  ],
  documents: [
    { name: 'Initial Assessment Report', type: 'PDF', size: '1.2 MB', icon: FileText },
    { name: 'Exercise Program Week 4', type: 'PDF', size: '850 KB', icon: FileText },
    { name: 'Home Exercise Video Guide', type: 'MP4', size: '45 MB', icon: Video },
    { name: 'Discharge Criteria Checklist', type: 'PDF', size: '320 KB', icon: FileText },
  ],
};

function CircularProgress({ percent }: { percent: number }) {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r={radius} fill="none" stroke="#D4E4D5" strokeWidth="6" />
        <circle
          cx="45" cy="45" r={radius} fill="none" stroke="#7A9E7E" strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
          transform="rotate(-90 45 45)"
        />
      </svg>
      <span className="font-display text-2xl font-bold mt-2" style={{ color: '#0F4C5C' }}>
        {percent}%
      </span>
      <span className="text-xs" style={{ color: '#5C7A6B' }}>
        {demoData.progress.sessionsCompleted} of {demoData.progress.totalSessions} sessions
      </span>
    </div>
  );
}

function MiniLineChart() {
  const data = demoData.painTrend;
  const width = 160;
  const height = 70;
  const maxPain = 10;
  const padding = 8;

  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * (width - 2 * padding),
    y: height - padding - (d.level / maxPain) * (height - 2 * padding),
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <path d={pathD} fill="none" stroke="#7A9E7E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#7A9E7E" />
        ))}
      </svg>
      <div className="flex items-center gap-1.5 mt-3">
        <TrendingDown size={16} style={{ color: '#7A9E7E' }} />
        <span className="text-sm font-medium" style={{ color: '#0F4C5C' }}>
          Pain: 8/10 → 3/10
        </span>
      </div>
      <span className="text-xs" style={{ color: '#5C7A6B' }}>Over 12 sessions</span>
    </div>
  );
}

export default function Dashboard() {
  const [expandedSessions, setExpandedSessions] = useState<number[]>([12, 11, 10]);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(demoData.messages);

  const toggleSession = (id: number) => {
    setExpandedSessions((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { from: 'patient', text: newMessage, time: 'Just now' }]);
    setNewMessage('');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F5F0' }}>
      <Navigation />

      {/* Dashboard Header */}
      <div
        className="pt-[72px] px-6 py-10"
        style={{ background: 'linear-gradient(135deg, #0F4C5C 0%, #7A9E7E 100%)' }}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Welcome back, {demoData.patient.name}
              </h1>
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
              >
                Demo Data — Sample View
              </span>
            </div>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Patient ID: {demoData.patient.id} | Last visit: {demoData.patient.lastVisit}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="flex items-center gap-2 font-body text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer transition-all hover:bg-opacity-90"
              style={{ backgroundColor: '#FFFFFF', color: '#0F4C5C' }}
            >
              <Calendar size={14} />
              Book Next Appointment
            </span>
            <span className="flex items-center gap-2 text-sm text-white cursor-pointer transition-opacity hover:opacity-80">
              <Download size={14} />
              Report
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-[1200px] mx-auto px-6 py-8 space-y-6">
        {/* Treatment Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Overall Progress */}
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#0F4C5C' }}>
              Overall Progress
            </h3>
            <CircularProgress percent={demoData.progress.percent} />
          </div>

          {/* Pain Level Trend */}
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#0F4C5C' }}>
              Pain Level Trend
            </h3>
            <MiniLineChart />
          </div>

          {/* Next Appointment */}
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
            <h3 className="font-body text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#0F4C5C' }}>
              Next Appointment
            </h3>
            <div className="flex items-start gap-3">
              <Calendar size={24} style={{ color: '#7A9E7E' }} className="mt-1 shrink-0" />
              <div>
                <p className="font-body text-base font-semibold" style={{ color: '#0F4C5C' }}>
                  {demoData.nextAppointment.date}, {demoData.nextAppointment.time}
                </p>
                <p className="text-sm mt-1" style={{ color: '#5C7A6B' }}>
                  Session {demoData.nextAppointment.session}: {demoData.nextAppointment.title}
                </p>
                <span
                  className="inline-block mt-3 text-sm font-medium cursor-pointer transition-colors hover:underline"
                  style={{ color: '#7A9E7E' }}
                >
                  Reschedule
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Timeline */}
        <div className="bg-white rounded-2xl p-6 sm:p-8" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
          <h3 className="font-body text-lg font-semibold mb-6" style={{ color: '#0F4C5C' }}>
            Treatment Timeline
          </h3>

          <div className="relative pl-6">
            {/* Vertical line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-0.5" style={{ backgroundColor: '#D4E4D5' }} />

            <div className="space-y-4">
              {demoData.timeline.map((session) => (
                <div key={session.id} className="relative">
                  {/* Dot */}
                  <div
                    className="absolute -left-6 top-1.5 w-4 h-4 rounded-full border-2"
                    style={{
                      backgroundColor: session.status === 'completed' ? '#7A9E7E' : '#FFFFFF',
                      borderColor: session.status === 'completed' ? '#7A9E7E' : '#D4E4D5',
                    }}
                  />

                  <div
                    className="cursor-pointer"
                    onClick={() => toggleSession(session.id)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-body text-sm font-semibold" style={{ color: '#0F4C5C' }}>
                        Session {session.id}
                      </span>
                      <span className="text-xs" style={{ color: '#5C7A6B' }}>{session.date}</span>
                      {session.status === 'completed' ? (
                        <CheckCircle2 size={14} style={{ color: '#7A9E7E' }} />
                      ) : (
                        <Clock size={14} style={{ color: '#DDD6F3' }} />
                      )}
                      {expandedSessions.includes(session.id) ? (
                        <ChevronUp size={14} style={{ color: '#5C7A6B' }} />
                      ) : (
                        <ChevronDown size={14} style={{ color: '#5C7A6B' }} />
                      )}
                    </div>
                    <p className="text-sm font-medium mt-0.5" style={{ color: '#0F4C5C' }}>
                      {session.title}
                    </p>

                    {expandedSessions.includes(session.id) && session.notes && (
                      <p className="text-sm mt-2 pl-3 py-2 rounded-lg" style={{ color: '#5C7A6B', backgroundColor: '#F7F5F0' }}>
                        {session.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exercise Log Table */}
          <div className="mt-8">
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#0F4C5C' }}>
              Recent Exercise Log
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid #D4E4D5' }}>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Date</th>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Exercise</th>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Sets</th>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Reps</th>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Pain</th>
                    <th className="text-left py-2.5 px-3 font-medium" style={{ color: '#5C7A6B' }}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {demoData.exerciseLog.map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(212,228,213,0.5)' }}>
                      <td className="py-2.5 px-3" style={{ color: '#0F4C5C' }}>{row.date}</td>
                      <td className="py-2.5 px-3 font-medium" style={{ color: '#0F4C5C' }}>{row.exercise}</td>
                      <td className="py-2.5 px-3" style={{ color: '#5C7A6B' }}>{row.sets}</td>
                      <td className="py-2.5 px-3" style={{ color: '#5C7A6B' }}>{row.reps}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: parseInt(row.pain) <= 2 ? '#D4E4D5' : parseInt(row.pain) <= 4 ? '#DDD6F3' : '#FAACA833',
                            color: '#0F4C5C',
                          }}
                        >
                          {row.pain}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-xs" style={{ color: '#5C7A6B' }}>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Messages & Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6">
          {/* Messages */}
          <div className="bg-white rounded-2xl p-6 sm:p-8" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
            <div className="flex items-center gap-2 mb-6">
              <MessageCircle size={20} style={{ color: '#7A9E7E' }} />
              <h3 className="font-body text-lg font-semibold" style={{ color: '#0F4C5C' }}>
                Messages
              </h3>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === 'patient' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className="max-w-[80%] rounded-2xl px-4 py-3"
                    style={{
                      backgroundColor: msg.from === 'patient' ? '#D4E4D5' : '#7A9E7E',
                      color: msg.from === 'patient' ? '#0F4C5C' : '#FFFFFF',
                    }}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <span
                      className="block text-[10px] mt-1.5 opacity-70"
                      style={{ color: msg.from === 'patient' ? '#5C7A6B' : 'rgba(255,255,255,0.7)' }}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Send Message */}
            <div className="flex items-center gap-3 mt-6 pt-4" style={{ borderTop: '1px solid #D4E4D5' }}>
              <input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-4 py-3 rounded-full border text-sm outline-none focus:ring-2"
                style={{ borderColor: '#D4E4D5', color: '#0F4C5C' }}
              />
              <button
                onClick={handleSendMessage}
                className="p-3 rounded-full transition-all hover:opacity-80"
                style={{ backgroundColor: '#7A9E7E' }}
              >
                <Send size={16} color="white" />
              </button>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-2xl p-6 sm:p-8" style={{ boxShadow: '0 2px 12px rgba(15, 76, 92, 0.04)' }}>
            <div className="flex items-center gap-2 mb-6">
              <FileText size={20} style={{ color: '#7A9E7E' }} />
              <h3 className="font-body text-lg font-semibold" style={{ color: '#0F4C5C' }}>
                Documents
              </h3>
            </div>

            <div className="space-y-3">
              {demoData.documents.map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-[#F7F5F0]"
                  style={{ border: '1px solid #D4E4D5' }}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ backgroundColor: '#D4E4D5' }}
                  >
                    <doc.icon size={18} style={{ color: '#7A9E7E' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#0F4C5C' }}>
                      {doc.name}
                    </p>
                    <p className="text-xs" style={{ color: '#5C7A6B' }}>
                      {doc.type} · {doc.size}
                    </p>
                  </div>
                  <Download size={16} style={{ color: '#7A9E7E' }} className="shrink-0" />
                </div>
              ))}
            </div>

            {/* Discharge Info */}
            <div
              className="mt-6 p-4 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#F7F5F0' }}
            >
              <AlertCircle size={18} style={{ color: '#7A9E7E' }} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium" style={{ color: '#0F4C5C' }}>
                  Discharge Estimate
                </p>
                <p className="text-xs mt-1" style={{ color: '#5C7A6B' }}>
                  Based on your current progress, estimated discharge is around <strong>5 July 2025</strong> (4 more sessions).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="flex items-center justify-between pt-4 pb-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium transition-colors hover:underline"
            style={{ color: '#7A9E7E' }}
          >
            <LogOut size={14} />
            Back to Website
          </Link>
          <span className="text-xs" style={{ color: '#5C7A6B' }}>
            Demo Mode — Sample Patient Data
          </span>
        </div>
      </main>
    </div>
  );
}
