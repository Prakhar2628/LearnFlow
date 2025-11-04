import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayIcon, PauseIcon, StopIcon, PlusIcon } from '@heroicons/react/24/outline';

const StudyPlanner = () => {
  // Timer States
  const [timeLeft, setTimeLeft] = useState(30 * 60); // default 30 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [elapsedCounter, setElapsedCounter] = useState(0); // counts seconds toward next minute
  const intervalRef = useRef(null);
  const isBreakRef = useRef(isBreak);
  const lastIncrementRef = useRef(0);
  
  // Study Sessions State
  const [sessions, setSessions] = useState(() => {
    const savedSessions = localStorage.getItem('studySessions');
    return savedSessions ? JSON.parse(savedSessions) : [];
  });

  // New Session Form State
  const [newSession, setNewSession] = useState({
    title: '',
    duration: 30,
    subject: '',
  });
  const [editingSessionId, setEditingSessionId] = useState(null);
  const [editSessionData, setEditSessionData] = useState({ title: '', subject: '', duration: 30 });

  // Stats
  const [stats, setStats] = useState(() => {
    const savedStats = localStorage.getItem('studyStats');
    return savedStats ? JSON.parse(savedStats) : {
      totalSessions: 0,
      totalMinutes: 0,
      completedPomodoros: 0,
    };
  });

  // Save sessions to localStorage
  useEffect(() => {
    localStorage.setItem('studySessions', JSON.stringify(sessions));
  }, [sessions]);

  // Save stats to localStorage
  useEffect(() => {
    localStorage.setItem('studyStats', JSON.stringify(stats));
  }, [stats]);

  // Timer Effect
  // Interval effect: run every second when active. Do NOT depend on timeLeft to avoid multiple intervals.
  // Use a single interval stored in a ref to avoid duplicate intervals (which caused double increments)
  useEffect(() => {
    isBreakRef.current = isBreak;
  }, [isBreak]);

  useEffect(() => {
    // clear any existing interval first
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);

        // only count elapsed during focus time
        if (!isBreakRef.current) {
          setElapsedCounter(prev => {
            const next = prev + 1;
              if (next >= 60) {
                const now = Date.now();
                // prevent duplicate increments happening in rapid succession
                if (now - lastIncrementRef.current > 900) {
                  setStats(prevStats => ({ ...prevStats, totalMinutes: prevStats.totalMinutes + 1 }));
                  lastIncrementRef.current = now;
                }
                return next - 60;
              }
            return next;
          });
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive]);

  // Watch for timer reaching zero to handle session completion / break transitions.
  useEffect(() => {
    if (timeLeft === 0) {
      if (!isBreak) {
        // Study session completed
        const session = sessions.find(s => s.id === currentSessionId);

        // increment completed pomodoros; totalMinutes tracked live above
        setStats(prev => ({
          ...prev,
          completedPomodoros: prev.completedPomodoros + 1,
        }));

        if (session) {
          setSessions(prev => prev.map(s => s.id === session.id ? { ...s, completed: true, remainingSeconds: 0 } : s));
        }

        setIsBreak(true);
        setTimeLeft(5 * 60); // 5 minute break
        setCurrentSessionId(null);
        setElapsedCounter(0);
      } else {
        // Break completed
        setIsBreak(false);
        setTimeLeft(30 * 60);
        setIsActive(false);
      }
    }
  }, [timeLeft, isBreak, currentSessionId, sessions]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    // reset to default 30 minutes or current session remaining time
    if (currentSessionId) {
      const s = sessions.find(ss => ss.id === currentSessionId);
      setTimeLeft(s && s.remainingSeconds ? s.remainingSeconds : 30 * 60);
    } else {
      setTimeLeft(30 * 60);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const session = {
      ...newSession,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString(),
      remainingSeconds: Number(newSession.duration) * 60,
    };
    setSessions([...sessions, session]);
    setStats(prev => ({
      ...prev,
      totalSessions: prev.totalSessions + 1,
    }));
    setNewSession({ title: '', duration: 30, subject: '' });
  };

  const startSession = (session) => {
    // if another session was running, save its remaining time
    if (currentSessionId && currentSessionId !== session.id) {
      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, remainingSeconds: timeLeft } : s));
    }
  // reset elapsed counter for minute tracking when starting a session
  setElapsedCounter(0);
  // start the timer with the session's remainingSeconds (if paused) or full duration
    const seconds = session.remainingSeconds ? Number(session.remainingSeconds) : Number(session.duration) * 60;
    setTimeLeft(seconds);
    setIsBreak(false);
    setCurrentSessionId(session.id);
    setIsActive(true);
  };

  // persist remainingSeconds when pausing so resume works
  useEffect(() => {
    if (!isActive && currentSessionId) {
      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, remainingSeconds: timeLeft } : s));
    }
  }, [isActive]);

  const startEditing = (session) => {
    setEditingSessionId(session.id);
    setEditSessionData({ title: session.title, subject: session.subject, duration: session.duration });
  };

  const saveEdit = (id) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, title: editSessionData.title, subject: editSessionData.subject, duration: Number(editSessionData.duration), remainingSeconds: Number(editSessionData.duration) * 60 } : s));
    setEditingSessionId(null);
  };

  const cancelEdit = () => setEditingSessionId(null);

  const toggleSessionComplete = (id) => {
    setSessions(prev => prev.map(session =>
      session.id === id ? { ...session, completed: !session.completed } : session
    ));
  };

  const deleteSession = (id) => {
    if (currentSessionId === id) {
      setIsActive(false);
      setCurrentSessionId(null);
    }
    setSessions(prev => prev.filter(session => session.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Study Planner</h1>
          <p className="text-gray-400">Plan your study sessions and stay focused</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Pomodoro Timer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {isBreak ? 'Break Time' : 'Focus Time'}
            </h2>
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-400 mb-8">
                {formatTime(timeLeft)}
              </div>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={toggleTimer}
                  className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  {isActive ? (
                    <PauseIcon className="w-6 h-6 text-white" />
                  ) : (
                    <PlayIcon className="w-6 h-6 text-white" />
                  )}
                </button>
                <button
                  onClick={resetTimer}
                  className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
                >
                  <StopIcon className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Your Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-3xl font-bold text-blue-400">
                  {stats.totalSessions}
                </div>
                <div className="text-gray-400 text-sm">Total Sessions</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-3xl font-bold text-purple-400">
                  {stats.completedPomodoros}
                </div>
                <div className="text-gray-400 text-sm">Completed Pomodoros</div>
              </div>
              <div className="text-center p-4 bg-gray-700 rounded-lg">
                <div className="text-3xl font-bold text-green-400">
                  {stats.totalMinutes}
                </div>
                <div className="text-gray-400 text-sm">Total Minutes</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Add New Session Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gray-800 rounded-xl p-6 border border-gray-700"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Plan New Session</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={newSession.title}
              onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
              placeholder="Session Title"
              className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
              required
            />
            <input
              type="text"
              value={newSession.subject}
              onChange={(e) => setNewSession({ ...newSession, subject: e.target.value })}
              placeholder="Subject"
              className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
              required
            />
            <input
              type="number"
              min="1"
              value={newSession.duration}
              onChange={(e) => setNewSession({ ...newSession, duration: Number(e.target.value) })}
              placeholder="Duration (minutes)"
              className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
              required
            />
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200"
            >
              Add Session
            </button>
          </form>
        </motion.div>

        {/* Sessions List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 space-y-4"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Planned Sessions</h2>
          <AnimatePresence>
            {sessions.map((session) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`bg-gray-800 rounded-xl p-6 border ${
                  session.completed ? 'border-green-500/30' : 'border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    {editingSessionId === session.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editSessionData.title}
                          onChange={(e) => setEditSessionData({ ...editSessionData, title: e.target.value })}
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        />
                        <input
                          type="text"
                          value={editSessionData.subject}
                          onChange={(e) => setEditSessionData({ ...editSessionData, subject: e.target.value })}
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        />
                        <input
                          type="number"
                          min="1"
                          value={editSessionData.duration}
                          onChange={(e) => setEditSessionData({ ...editSessionData, duration: Number(e.target.value) })}
                          className="w-36 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                        />
                      </div>
                    ) : (
                      <>
                        <h3 className={`text-xl font-semibold ${
                          session.completed ? 'text-gray-500 line-through' : 'text-white'
                        }`}>
                          {session.title}
                        </h3>
                        <p className="text-gray-400">Subject: {session.subject}</p>
                        <p className="text-gray-500 text-sm">Created: {new Date(session.createdAt).toLocaleDateString()}</p>
                        <p className="text-gray-400 text-sm">Duration: {session.duration || 30} min{session.remainingSeconds != null ? ` · Remaining: ${formatTime(session.remainingSeconds)}` : ''}</p>
                      </>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {editingSessionId === session.id ? (
                      <>
                        <button onClick={() => saveEdit(session.id)} className="px-3 py-2 bg-green-600 rounded-lg text-white">Save</button>
                        <button onClick={cancelEdit} className="px-3 py-2 bg-gray-700 rounded-lg text-white">Cancel</button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startSession(session)}
                          className="p-2 rounded-lg transition-colors duration-200 text-blue-400 hover:bg-blue-500/20"
                          title="Start this session"
                        >
                          <PlayIcon className="w-6 h-6" />
                        </button>
                        <button onClick={() => startEditing(session)} className="p-2 text-yellow-400 hover:bg-yellow-500/20 rounded-lg">
                          Edit
                        </button>
                        <button
                          onClick={() => deleteSession(session.id)}
                          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors duration-200"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {sessions.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-gray-400"
            >
              No study sessions planned. Start by adding a new session!
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default StudyPlanner;