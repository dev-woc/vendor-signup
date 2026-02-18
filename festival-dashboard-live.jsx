import React, { useState, useEffect } from 'react';

export default function MatchaFestivalDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [vendors, setVendors] = useState([
    { id: 1, name: 'Zen Garden Booth', contact: 'Sarah Chen', phone: '555-0123', location: 'Zone A-1', status: 'loaded-in', loadInTime: '7:30 AM', notes: 'Needs electricity hookup' },
    { id: 2, name: 'Matcha Mixology Bar', contact: 'James Park', phone: '555-0124', location: 'Zone B-3', status: 'in-progress', loadInTime: '8:00 AM', notes: 'Large ice delivery expected' },
    { id: 3, name: 'Wellness Workshop', contact: 'Maya Williams', phone: '555-0125', location: 'Zone C-2', status: 'pending', loadInTime: '9:00 AM', notes: 'Yoga mats provided' },
    { id: 4, name: 'Artisan Matcha Pottery', contact: 'David Kim', phone: '555-0126', location: 'Zone A-4', status: 'loaded-in', loadInTime: '7:45 AM', notes: 'Fragile items' },
    { id: 5, name: 'Tea Ceremony Stage', contact: 'Yuki Tanaka', phone: '555-0127', location: 'Main Stage', status: 'in-progress', loadInTime: '8:30 AM', notes: 'Sound check at 10 AM' },
  ]);

  const [messages, setMessages] = useState([
    { id: 1, sender: 'Operations Team', message: 'Load-in gates open. All vendors checked in.', time: '7:00 AM', priority: 'info', status: 'handled' },
    { id: 2, sender: 'Security', message: 'Zone B access clear. Trucks can proceed.', time: '7:15 AM', priority: 'info', status: 'handled' },
    { id: 3, sender: 'Sarah Chen', message: 'Electricity not working at A-1, need electrician', time: '7:45 AM', priority: 'urgent', status: 'read' },
    { id: 4, sender: 'Facilities', message: 'Electrician dispatched to Zone A', time: '7:50 AM', priority: 'info', status: 'unread' },
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [messageUrgency, setMessageUrgency] = useState('info');
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [eventSettings, setEventSettings] = useState({
    eventName: 'Matcha Festival',
    eventDate: '2026-03-15T09:00:00', // Format: YYYY-MM-DDTHH:MM:SS
    zones: ['Zone A', 'Zone B', 'Zone C', 'Main Stage'],
    loadInTimeSlots: ['6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM']
  });
  const [tasks, setTasks] = useState([
    { id: 1, task: 'Test all electricity hookups', completed: true, priority: 'high' },
    { id: 2, task: 'Confirm ice delivery for mixology bar', completed: false, priority: 'high' },
    { id: 3, task: 'Set up signage at main entrance', completed: false, priority: 'medium' },
    { id: 4, task: 'Brief security team on access routes', completed: true, priority: 'high' },
    { id: 5, task: 'Arrange yoga mats for wellness area', completed: false, priority: 'low' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [newVendor, setNewVendor] = useState({
    name: '',
    contact: '',
    phone: '',
    location: '',
    loadInTime: '',
    notes: '',
    status: 'pending'
  });

  const statusColors = {
    'pending': '#f59e0b',
    'in-progress': '#3b82f6',
    'loaded-in': '#10b981',
    'issue': '#ef4444'
  };

  const statusLabels = {
    'pending': 'Pending',
    'in-progress': 'In Progress',
    'loaded-in': 'Loaded In',
    'issue': 'Issue'
  };

  const filteredVendors = statusFilter === 'all' 
    ? vendors 
    : vendors.filter(v => v.status === statusFilter);

  const searchedVendors = searchQuery.trim() === ''
    ? filteredVendors
    : filteredVendors.filter(v => 
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.phone.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const stats = {
    total: vendors.length,
    loadedIn: vendors.filter(v => v.status === 'loaded-in').length,
    inProgress: vendors.filter(v => v.status === 'in-progress').length,
    pending: vendors.filter(v => v.status === 'pending').length,
    issues: vendors.filter(v => v.status === 'issue').length,
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([{
        id: messages.length + 1,
        sender: 'You (Owner)',
        message: newMessage,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        priority: messageUrgency,
        status: 'unread'
      }, ...messages]);
      setNewMessage('');
      setMessageUrgency('info'); // Reset to normal after sending
    }
  };

  const updateMessageStatus = (messageId, newStatus) => {
    setMessages(messages.map(m => 
      m.id === messageId ? { ...m, status: newStatus } : m
    ));
  };

  const toggleTaskComplete = (taskId) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: tasks.length + 1,
        task: newTask,
        completed: false,
        priority: newTaskPriority
      }]);
      setNewTask('');
      setNewTaskPriority('medium');
    }
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const updateVendorStatus = (vendorId, newStatus) => {
    setVendors(vendors.map(v => 
      v.id === vendorId ? { ...v, status: newStatus } : v
    ));
  };

  const handleAddVendor = () => {
    if (newVendor.name && newVendor.contact) {
      setVendors([{
        id: vendors.length + 1,
        ...newVendor
      }, ...vendors]);
      setNewVendor({
        name: '',
        contact: '',
        phone: '',
        location: '',
        loadInTime: '',
        notes: '',
        status: 'pending'
      });
      setShowAddVendor(false);
    }
  };

  const toggleVendorSelection = (vendorId) => {
    setSelectedVendors(prev => 
      prev.includes(vendorId) 
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedVendors.length === searchedVendors.length) {
      setSelectedVendors([]);
    } else {
      setSelectedVendors(searchedVendors.map(v => v.id));
    }
  };

  const bulkUpdateStatus = (newStatus) => {
    setVendors(vendors.map(v => 
      selectedVendors.includes(v.id) ? { ...v, status: newStatus } : v
    ));
    setSelectedVendors([]);
    setShowBulkActions(false);
  };

  const getTimeUntilEvent = () => {
    const now = new Date();
    const eventDate = new Date(eventSettings.eventDate);
    const diff = eventDate - now;
    
    if (diff <= 0) return { expired: true };
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds, expired: false };
  };

  const [countdown, setCountdown] = React.useState(getTimeUntilEvent());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeUntilEvent());
    }, 1000);
    return () => clearInterval(timer);
  }, [eventSettings.eventDate]);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #0f172a, #064e3b, #0f172a)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      WebkitTapHighlightColor: 'transparent'
    }}>
      {/* Mobile viewport meta tag would go in HTML head, but we'll handle it with CSS */}
      <style>{`
        @media (max-width: 768px) {
          * {
            -webkit-tap-highlight-color: transparent;
          }
          
          /* Better touch scrolling */
          * {
            -webkit-overflow-scrolling: touch;
          }
          
          /* Prevent zoom on input focus */
          input, select, textarea {
            font-size: 16px !important;
          }
          
          /* Hide scrollbar but keep functionality */
          ::-webkit-scrollbar {
            width: 4px;
            height: 4px;
          }
          
          ::-webkit-scrollbar-track {
            background: rgba(15, 23, 42, 0.3);
          }
          
          ::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.3);
            border-radius: 2px;
          }
        }
        
        /* Ensure buttons are touch-friendly (min 44px) */
        button {
          min-height: 44px;
          touch-action: manipulation;
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid rgba(16, 185, 129, 0.2)',
        backgroundColor: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(20px)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(12px, 3vw, 20px) clamp(16px, 4vw, 24px)' }}>
          {/* Top Row: Title and Settings Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'clamp(12px, 3vw, 16px)', gap: '12px' }}>
            <div style={{ flex: '1', minWidth: 0 }}>
              <h1 style={{
                fontSize: 'clamp(20px, 5vw, 36px)',
                fontWeight: 'bold',
                background: 'linear-gradient(to right, #34d399, #6ee7b7, #34d399)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                margin: 0,
                lineHeight: 1.2
              }}>
                {eventSettings.eventName}
              </h1>
              <p style={{ marginTop: '4px', color: 'rgba(167, 243, 208, 0.6)', fontSize: 'clamp(11px, 2.5vw, 14px)' }}>
                Day-of Command Center
              </p>
            </div>
            <button
              onClick={() => setActiveTab('settings')}
              style={{
                backgroundColor: activeTab === 'settings' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(51, 65, 85, 0.5)',
                border: activeTab === 'settings' ? '1px solid #34d399' : '1px solid rgba(16, 185, 129, 0.2)',
                padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 3vw, 16px)',
                borderRadius: '8px',
                color: activeTab === 'settings' ? '#34d399' : 'rgba(167, 243, 208, 0.7)',
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
                flexShrink: 0,
                whiteSpace: 'nowrap'
              }}
            >
              <span>⚙️</span>
              <span style={{ display: window.innerWidth < 640 ? 'none' : 'inline' }}>Settings</span>
            </button>
          </div>

          {/* Bottom Row: Countdown and Current Time */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'clamp(12px, 3vw, 20px)', paddingTop: 'clamp(8px, 2vw, 12px)', borderTop: '1px solid rgba(16, 185, 129, 0.1)', flexWrap: 'wrap' }}>
            {/* Event Countdown */}
            <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
              <div style={{ fontSize: 'clamp(10px, 2vw, 12px)', color: 'rgba(167, 243, 208, 0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {countdown.expired ? '🎉 Event Started!' : '⏱️ Time Until Event'}
              </div>
              {!countdown.expired ? (
                <div style={{ display: 'flex', gap: 'clamp(4px, 1.5vw, 8px)', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ textAlign: 'center', minWidth: 'clamp(35px, 8vw, 45px)' }}>
                    <div style={{ fontSize: 'clamp(18px, 5vw, 28px)', fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>
                      {countdown.days}
                    </div>
                    <div style={{ fontSize: 'clamp(8px, 1.5vw, 9px)', color: 'rgba(167, 243, 208, 0.4)', marginTop: '2px', fontWeight: '600' }}>DAYS</div>
                  </div>
                  <div style={{ fontSize: 'clamp(16px, 4vw, 24px)', color: 'rgba(167, 243, 208, 0.3)', fontWeight: 'bold' }}>:</div>
                  <div style={{ textAlign: 'center', minWidth: 'clamp(35px, 8vw, 45px)' }}>
                    <div style={{ fontSize: 'clamp(18px, 5vw, 28px)', fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>
                      {String(countdown.hours).padStart(2, '0')}
                    </div>
                    <div style={{ fontSize: 'clamp(8px, 1.5vw, 9px)', color: 'rgba(167, 243, 208, 0.4)', marginTop: '2px', fontWeight: '600' }}>HRS</div>
                  </div>
                  <div style={{ fontSize: 'clamp(16px, 4vw, 24px)', color: 'rgba(167, 243, 208, 0.3)', fontWeight: 'bold' }}>:</div>
                  <div style={{ textAlign: 'center', minWidth: 'clamp(35px, 8vw, 45px)' }}>
                    <div style={{ fontSize: 'clamp(18px, 5vw, 28px)', fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>
                      {String(countdown.minutes).padStart(2, '0')}
                    </div>
                    <div style={{ fontSize: 'clamp(8px, 1.5vw, 9px)', color: 'rgba(167, 243, 208, 0.4)', marginTop: '2px', fontWeight: '600' }}>MIN</div>
                  </div>
                  <div style={{ fontSize: 'clamp(16px, 4vw, 24px)', color: 'rgba(167, 243, 208, 0.3)', fontWeight: 'bold' }}>:</div>
                  <div style={{ textAlign: 'center', minWidth: 'clamp(35px, 8vw, 45px)' }}>
                    <div style={{ fontSize: 'clamp(18px, 5vw, 28px)', fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>
                      {String(countdown.seconds).padStart(2, '0')}
                    </div>
                    <div style={{ fontSize: 'clamp(8px, 1.5vw, 9px)', color: 'rgba(167, 243, 208, 0.4)', marginTop: '2px', fontWeight: '600' }}>SEC</div>
                  </div>
                </div>
              ) : (
                <div style={{ fontSize: 'clamp(20px, 5vw, 28px)', fontWeight: 'bold', color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>🎉</span> LIVE NOW
                </div>
              )}
            </div>

            {/* Current Time */}
            <div style={{ textAlign: 'right', flex: '0 1 auto' }}>
              <div style={{ fontSize: 'clamp(10px, 2vw, 12px)', color: 'rgba(167, 243, 208, 0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                🕐 Current Time
              </div>
              <div style={{ fontSize: 'clamp(20px, 5vw, 28px)', fontWeight: 'bold', color: '#34d399', lineHeight: 1 }}>
                {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div style={{
        borderBottom: '1px solid rgba(16, 185, 129, 0.1)',
        backgroundColor: 'rgba(15, 23, 42, 0.3)',
        backdropFilter: 'blur(10px)',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 24px)' }}>
          <nav style={{ display: 'flex', gap: '4px', minWidth: 'max-content' }}>
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'vendors', label: 'Vendor Management' },
              { id: 'map', label: 'Venue Map' },
              { id: 'communications', label: 'Team Comms' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: 'clamp(12px, 3vw, 16px) clamp(16px, 4vw, 24px)',
                  borderBottom: activeTab === tab.id ? '2px solid #34d399' : '2px solid transparent',
                  color: activeTab === tab.id ? '#34d399' : 'rgba(167, 243, 208, 0.5)',
                  backgroundColor: activeTab === tab.id ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'all 0.2s',
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  whiteSpace: 'nowrap'
                }}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(16px, 4vw, 32px) clamp(16px, 4vw, 24px)' }}>
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <StatCard title="Total Vendors" value={stats.total} color="#34d399" />
              <StatCard title="Loaded In" value={stats.loadedIn} color="#10b981" />
              <StatCard title="In Progress" value={stats.inProgress} color="#3b82f6" />
              <StatCard title="Pending" value={stats.pending} color="#f59e0b" />
            </div>

            {/* Recent Activity */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#34d399', marginBottom: '16px' }}>
                Recent Activity
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {messages.slice(0, 5).map(msg => (
                  <div key={msg.id} style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '12px',
                    backgroundColor: 'rgba(51, 65, 85, 0.3)',
                    borderRadius: '8px',
                    border: '1px solid rgba(71, 85, 105, 0.3)'
                  }}>
                    <div style={{
                      width: '8px',
                      borderRadius: '4px',
                      backgroundColor: msg.priority === 'urgent' ? '#ef4444' : '#34d399',
                      flexShrink: 0
                    }}></div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', flexWrap: 'wrap', gap: '8px' }}>
                        <span style={{ fontWeight: '600', color: 'rgba(167, 243, 208, 1)' }}>{msg.sender}</span>
                        <span style={{ fontSize: '12px', color: 'rgba(167, 243, 208, 0.4)' }}>{msg.time}</span>
                      </div>
                      <p style={{ color: 'rgba(229, 231, 235, 0.8)', fontSize: '14px', margin: 0, wordBreak: 'break-word' }}>{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task List */}
            <div style={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>
                  Task List
                </h2>
                <div style={{ fontSize: '14px', color: 'rgba(167, 243, 208, 0.6)' }}>
                  {tasks.filter(t => t.completed).length} / {tasks.length} completed
                </div>
              </div>

              {/* Add Task Form */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value)}
                  style={{
                    backgroundColor: 'rgba(51, 65, 85, 1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    color: 'rgba(229, 231, 235, 1)',
                    fontSize: '14px',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                  placeholder="Add a new task..."
                  style={{
                    flex: '1 1 200px',
                    backgroundColor: 'rgba(51, 65, 85, 1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    color: 'rgba(229, 231, 235, 1)',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={addTask}
                  style={{
                    backgroundColor: '#10b981',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Add Task
                </button>
              </div>

              {/* Task List Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tasks.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'rgba(167, 243, 208, 0.4)', padding: '20px', margin: 0 }}>
                    No tasks yet. Add one to get started!
                  </p>
                ) : (
                  tasks.map(task => (
                    <div
                      key={task.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px',
                        backgroundColor: task.completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(51, 65, 85, 0.5)',
                        borderRadius: '8px',
                        border: `1px solid ${task.completed ? 'rgba(16, 185, 129, 0.4)' : 'rgba(71, 85, 105, 0.4)'}`,
                        transition: 'all 0.2s'
                      }}
                    >
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTaskComplete(task.id)}
                        style={{
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer',
                          accentColor: '#10b981',
                          flexShrink: 0
                        }}
                      />

                      {/* Priority Badge */}
                      <span style={{ 
                        fontSize: '11px',
                        fontWeight: '600',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        backgroundColor: task.priority === 'high' ? 'rgba(239, 68, 68, 0.2)' : task.priority === 'medium' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                        color: task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#10b981',
                        border: `1px solid ${task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#10b981'}`,
                        flexShrink: 0,
                        textTransform: 'uppercase'
                      }}>
                        {task.priority}
                      </span>

                      {/* Task Text */}
                      <span
                        style={{
                          flex: 1,
                          color: task.completed ? 'rgba(167, 243, 208, 0.5)' : 'rgba(229, 231, 235, 1)',
                          textDecoration: task.completed ? 'line-through' : 'none',
                          fontSize: '14px',
                          wordBreak: 'break-word'
                        }}
                      >
                        {task.task}
                      </span>

                      {/* Delete Button */}
                      <button
                        onClick={() => deleteTask(task.id)}
                        style={{
                          backgroundColor: 'transparent',
                          border: 'none',
                          color: '#ef4444',
                          fontSize: '13px',
                          cursor: 'pointer',
                          padding: '4px 8px',
                          flexShrink: 0,
                          fontWeight: '600'
                        }}
                        title="Delete task"
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* VENDORS TAB */}
        {activeTab === 'vendors' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 4vw, 24px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <h2 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 'bold', color: '#34d399', margin: 0 }}>
                Vendor Management
              </h2>
              <button
                onClick={() => setShowAddVendor(!showAddVendor)}
                style={{
                  backgroundColor: showAddVendor ? 'rgba(239, 68, 68, 0.2)' : '#10b981',
                  padding: 'clamp(10px, 2.5vw, 12px) clamp(16px, 4vw, 24px)',
                  borderRadius: '8px',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'white',
                  fontSize: 'clamp(13px, 2.5vw, 14px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  minHeight: '44px'
                }}
              >
                {showAddVendor ? '✕ Cancel' : '+ Add Vendor'}
              </button>
            </div>

            {/* Add Vendor Form */}
            {showAddVendor && (
              <div style={{
                backgroundColor: 'rgba(30, 41, 59, 0.5)',
                backdropFilter: 'blur(20px)',
                border: '2px solid #10b981',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '16px' }}>
                  Add New Vendor
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Vendor Name *
                    </label>
                    <input
                      type="text"
                      value={newVendor.name}
                      onChange={(e) => setNewVendor({...newVendor, name: e.target.value})}
                      placeholder="e.g., Zen Garden Booth"
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      value={newVendor.contact}
                      onChange={(e) => setNewVendor({...newVendor, contact: e.target.value})}
                      placeholder="e.g., Sarah Chen"
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Phone
                    </label>
                    <input
                      type="text"
                      value={newVendor.phone}
                      onChange={(e) => setNewVendor({...newVendor, phone: e.target.value})}
                      placeholder="e.g., 555-0123"
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Location
                    </label>
                    <input
                      type="text"
                      value={newVendor.location}
                      onChange={(e) => setNewVendor({...newVendor, location: e.target.value})}
                      placeholder="e.g., Zone A-1"
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '14px',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Load-in Time
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '8px' }}>
                      {eventSettings.loadInTimeSlots.map(time => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setNewVendor({...newVendor, loadInTime: time})}
                          style={{
                            padding: '8px 12px',
                            borderRadius: '6px',
                            backgroundColor: newVendor.loadInTime === time ? '#10b981' : 'rgba(51, 65, 85, 1)',
                            border: newVendor.loadInTime === time ? '2px solid #34d399' : '1px solid rgba(16, 185, 129, 0.3)',
                            color: newVendor.loadInTime === time ? 'white' : 'rgba(229, 231, 235, 1)',
                            fontSize: '13px',
                            fontWeight: newVendor.loadInTime === time ? '600' : '400',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={newVendor.loadInTime}
                      onChange={(e) => setNewVendor({...newVendor, loadInTime: e.target.value})}
                      placeholder="Or type custom time..."
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '13px',
                        outline: 'none',
                        marginTop: '8px'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                      Status
                    </label>
                    <select
                      value={newVendor.status}
                      onChange={(e) => setNewVendor({...newVendor, status: e.target.value})}
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(51, 65, 85, 1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        color: 'rgba(229, 231, 235, 1)',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="loaded-in">Loaded In</option>
                      <option value="issue">Issue</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                  <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                    Notes
                  </label>
                  <textarea
                    value={newVendor.notes}
                    onChange={(e) => setNewVendor({...newVendor, notes: e.target.value})}
                    placeholder="e.g., Needs electricity hookup"
                    rows={3}
                    style={{
                      width: '100%',
                      backgroundColor: 'rgba(51, 65, 85, 1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: 'rgba(229, 231, 235, 1)',
                      fontSize: '14px',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'inherit'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '16px', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setShowAddVendor(false)}
                    style={{
                      backgroundColor: 'rgba(51, 65, 85, 0.5)',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'rgba(167, 243, 208, 0.8)',
                      fontSize: '14px'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddVendor}
                    disabled={!newVendor.name || !newVendor.contact}
                    style={{
                      backgroundColor: newVendor.name && newVendor.contact ? '#10b981' : 'rgba(16, 185, 129, 0.3)',
                      padding: '10px 20px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      border: 'none',
                      cursor: newVendor.name && newVendor.contact ? 'pointer' : 'not-allowed',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  >
                    Add Vendor
                  </button>
                </div>
              </div>
            )}

            {/* Search Bar */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="🔍 Search vendors by name, contact, location, or phone..."
                style={{
                  width: '100%',
                  backgroundColor: 'rgba(51, 65, 85, 0.5)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '8px',
                  padding: '12px 40px 12px 16px',
                  color: 'rgba(229, 231, 235, 1)',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: 'rgba(167, 243, 208, 0.6)',
                    cursor: 'pointer',
                    fontSize: '18px',
                    padding: '4px'
                  }}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Status Filter */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['all', 'pending', 'in-progress', 'loaded-in', 'issue'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontWeight: '500',
                    backgroundColor: statusFilter === filter ? '#10b981' : 'rgba(51, 65, 85, 0.5)',
                    color: statusFilter === filter ? 'white' : 'rgba(167, 243, 208, 0.6)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    fontSize: '14px'
                  }}
                >
                  {filter === 'all' ? 'All' : statusLabels[filter]}
                  {filter !== 'all' && ` (${vendors.filter(v => v.status === filter).length})`}
                </button>
              ))}
            </div>

            {/* Bulk Actions */}
            {searchedVendors.length > 0 && (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'rgba(167, 243, 208, 0.8)' }}>
                  <input
                    type="checkbox"
                    checked={selectedVendors.length === searchedVendors.length && searchedVendors.length > 0}
                    onChange={toggleSelectAll}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '14px', fontWeight: '500' }}>
                    Select All ({selectedVendors.length} selected)
                  </span>
                </label>
                {selectedVendors.length > 0 && (
                  <>
                    <span style={{ color: 'rgba(167, 243, 208, 0.3)' }}>|</span>
                    <button
                      onClick={() => bulkUpdateStatus('loaded-in')}
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        border: '1px solid #10b981',
                        padding: '6px 16px',
                        borderRadius: '6px',
                        color: '#10b981',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      ✓ Mark Loaded In
                    </button>
                    <button
                      onClick={() => bulkUpdateStatus('in-progress')}
                      style={{
                        backgroundColor: 'rgba(59, 130, 246, 0.2)',
                        border: '1px solid #3b82f6',
                        padding: '6px 16px',
                        borderRadius: '6px',
                        color: '#3b82f6',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => bulkUpdateStatus('pending')}
                      style={{
                        backgroundColor: 'rgba(245, 158, 11, 0.2)',
                        border: '1px solid #f59e0b',
                        padding: '6px 16px',
                        borderRadius: '6px',
                        color: '#f59e0b',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Set Pending
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Vendor List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {searchedVendors.length === 0 ? (
                <div style={{
                  backgroundColor: 'rgba(30, 41, 59, 0.5)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  padding: '48px 24px',
                  textAlign: 'center'
                }}>
                  <p style={{ color: 'rgba(167, 243, 208, 0.6)', fontSize: '16px', margin: 0 }}>
                    {searchQuery ? `No vendors found matching "${searchQuery}"` : 'No vendors found'}
                  </p>
                </div>
              ) : (
                searchedVendors.map(vendor => (
                <div key={vendor.id} style={{
                  backgroundColor: 'rgba(30, 41, 59, 0.5)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  padding: '24px'
                }}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                      <input
                        type="checkbox"
                        checked={selectedVendors.includes(vendor.id)}
                        onChange={() => toggleVendorSelection(vendor.id)}
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                      <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: 'rgba(167, 243, 208, 1)', margin: 0 }}>
                        {vendor.name}
                      </h3>
                      <span style={{
                        backgroundColor: statusColors[vendor.status],
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {statusLabels[vendor.status]}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', fontSize: '14px' }}>
                      <div>
                        <p style={{ color: 'rgba(167, 243, 208, 0.4)', margin: 0 }}>Contact</p>
                        <p style={{ color: 'rgba(229, 231, 235, 1)', fontWeight: '500', margin: '4px 0 0 0' }}>{vendor.contact}</p>
                      </div>
                      <div>
                        <p style={{ color: 'rgba(167, 243, 208, 0.4)', margin: 0 }}>Phone</p>
                        <p style={{ color: 'rgba(229, 231, 235, 1)', fontWeight: '500', margin: '4px 0 0 0' }}>{vendor.phone}</p>
                      </div>
                      <div>
                        <p style={{ color: 'rgba(167, 243, 208, 0.4)', margin: 0 }}>Location</p>
                        <p style={{ color: 'rgba(229, 231, 235, 1)', fontWeight: '500', margin: '4px 0 0 0' }}>{vendor.location}</p>
                      </div>
                      <div>
                        <p style={{ color: 'rgba(167, 243, 208, 0.4)', margin: 0 }}>Load-in Time</p>
                        <p style={{ color: 'rgba(229, 231, 235, 1)', fontWeight: '500', margin: '4px 0 0 0' }}>{vendor.loadInTime}</p>
                      </div>
                    </div>
                    {vendor.notes && (
                      <div style={{
                        marginTop: '12px',
                        padding: '12px',
                        backgroundColor: 'rgba(51, 65, 85, 0.3)',
                        borderRadius: '8px',
                        borderLeft: '4px solid #34d399'
                      }}>
                        <p style={{ color: 'rgba(167, 243, 208, 0.6)', fontSize: '14px', margin: 0 }}>
                          <span style={{ fontWeight: '600' }}>Notes:</span> {vendor.notes}
                        </p>
                      </div>
                    )}
                  </div>
                  <select
                    value={vendor.status}
                    onChange={(e) => updateVendorStatus(vendor.id, e.target.value)}
                    style={{
                      backgroundColor: 'rgba(51, 65, 85, 1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      color: 'rgba(229, 231, 235, 1)',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="loaded-in">Loaded In</option>
                    <option value="issue">Issue</option>
                  </select>
                </div>
              ))
              )}
            </div>
          </div>
        )}

        {/* MAP TAB */}
        {activeTab === 'map' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>Venue Map</h2>
            
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '32px'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                {['Zone A', 'Zone B', 'Zone C', 'Main Stage'].map(zone => (
                  <div key={zone} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '12px' }}>
                      {zone}
                    </h3>
                    {vendors.filter(v => 
                      zone === 'Main Stage' 
                        ? v.location === 'Main Stage' 
                        : v.location.startsWith(zone)
                    ).map(vendor => (
                      <div key={vendor.id} style={{
                        backgroundColor: 'rgba(51, 65, 85, 0.5)',
                        border: '1px solid rgba(16, 185, 129, 0.2)',
                        borderRadius: '8px',
                        padding: '16px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', gap: '8px' }}>
                          <span style={{ fontWeight: '600', color: 'rgba(167, 243, 208, 1)', fontSize: '14px' }}>{vendor.location}</span>
                          <span style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: statusColors[vendor.status],
                            flexShrink: 0
                          }}></span>
                        </div>
                        <p style={{ color: 'rgba(229, 231, 235, 0.8)', fontSize: '14px', margin: 0 }}>{vendor.name}</p>
                        <p style={{ color: 'rgba(167, 243, 208, 0.5)', fontSize: '12px', marginTop: '4px' }}>{vendor.contact}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMMUNICATIONS TAB */}
        {activeTab === 'communications' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>Team Communications</h2>
            
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '24px', borderBottom: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>Message Feed</h3>
              </div>
              <div style={{ height: '400px', overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map(msg => (
                  <div key={msg.id} style={{
                    padding: '16px',
                    borderRadius: '8px',
                    border: `1px solid ${msg.priority === 'urgent' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(71, 85, 105, 0.3)'}`,
                    backgroundColor: msg.priority === 'urgent' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(51, 65, 85, 0.3)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontWeight: '600', color: 'rgba(167, 243, 208, 1)' }}>{msg.sender}</span>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', color: 'rgba(167, 243, 208, 0.4)' }}>{msg.time}</span>
                        {/* Status Badge */}
                        <span style={{
                          fontSize: '11px',
                          fontWeight: '600',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          backgroundColor: msg.status === 'handled' ? 'rgba(16, 185, 129, 0.2)' : msg.status === 'read' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                          color: msg.status === 'handled' ? '#10b981' : msg.status === 'read' ? '#3b82f6' : '#f59e0b',
                          border: `1px solid ${msg.status === 'handled' ? '#10b981' : msg.status === 'read' ? '#3b82f6' : '#f59e0b'}`
                        }}>
                          {msg.status === 'handled' ? '✓ Handled' : msg.status === 'read' ? '👁 Read' : '● Unread'}
                        </span>
                      </div>
                    </div>
                    <p style={{ color: 'rgba(229, 231, 235, 0.9)', margin: '0 0 12px 0', wordBreak: 'break-word' }}>{msg.message}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      {msg.priority === 'urgent' && (
                        <div style={{ color: '#ef4444', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          ⚠ URGENT
                        </div>
                      )}
                      {!msg.priority || msg.priority === 'info' && <div></div>}
                      {/* Status Change Dropdown */}
                      <select
                        value={msg.status}
                        onChange={(e) => updateMessageStatus(msg.id, e.target.value)}
                        style={{
                          fontSize: '12px',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(51, 65, 85, 1)',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                          color: 'rgba(229, 231, 235, 1)',
                          cursor: 'pointer',
                          outline: 'none'
                        }}
                      >
                        <option value="unread">Mark Unread</option>
                        <option value="read">Mark Read</option>
                        <option value="handled">Mark Handled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ padding: '16px', borderTop: '1px solid rgba(16, 185, 129, 0.2)', backgroundColor: 'rgba(15, 23, 42, 0.5)' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    onClick={() => setMessageUrgency(messageUrgency === 'info' ? 'urgent' : 'info')}
                    style={{
                      backgroundColor: messageUrgency === 'urgent' ? '#ef4444' : 'rgba(51, 65, 85, 0.5)',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      border: messageUrgency === 'urgent' ? '2px solid #ef4444' : '2px solid rgba(71, 85, 105, 0.3)',
                      cursor: 'pointer',
                      color: 'white',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s'
                    }}
                    title="Toggle urgent priority"
                  >
                    {messageUrgency === 'urgent' ? '⚠️ URGENT' : '💬 Normal'}
                  </button>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message to the team..."
                    style={{
                      flex: '1 1 200px',
                      backgroundColor: 'rgba(51, 65, 85, 1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: 'rgba(229, 231, 235, 1)',
                      outline: 'none',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={handleSendMessage}
                    style={{
                      backgroundColor: '#10b981',
                      padding: '12px 24px',
                      borderRadius: '8px',
                      fontWeight: '600',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>⚙️ Settings</h2>
            
            {/* Event Settings */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '16px' }}>
                Event Configuration
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                    Event Name
                  </label>
                  <input
                    type="text"
                    value={eventSettings.eventName}
                    onChange={(e) => setEventSettings({...eventSettings, eventName: e.target.value})}
                    style={{
                      width: '100%',
                      backgroundColor: 'rgba(51, 65, 85, 1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: 'rgba(229, 231, 235, 1)',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: 'rgba(167, 243, 208, 0.8)', fontSize: '14px', marginBottom: '8px' }}>
                    Event Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={eventSettings.eventDate}
                    onChange={(e) => setEventSettings({...eventSettings, eventDate: e.target.value})}
                    style={{
                      width: '100%',
                      backgroundColor: 'rgba(51, 65, 85, 1)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: 'rgba(229, 231, 235, 1)',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
              <p style={{ marginTop: '12px', fontSize: '13px', color: 'rgba(167, 243, 208, 0.5)' }}>
                💡 The countdown timer updates automatically when you change the event date
              </p>
            </div>

            {/* Zone Management */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', margin: 0 }}>
                  Venue Zones
                </h3>
                <button
                  onClick={() => {
                    const newZone = prompt('Enter new zone name (e.g., "Zone D" or "VIP Area"):');
                    if (newZone && newZone.trim()) {
                      setEventSettings({
                        ...eventSettings,
                        zones: [...eventSettings.zones, newZone.trim()]
                      });
                    }
                  }}
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid #34d399',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    color: '#34d399',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  + Add Zone
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {eventSettings.zones.map((zone, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    gap: '8px', 
                    alignItems: 'center',
                    padding: '8px 12px',
                    backgroundColor: 'rgba(51, 65, 85, 0.3)',
                    borderRadius: '8px',
                    border: '1px solid rgba(16, 185, 129, 0.1)'
                  }}>
                    <span style={{ 
                      color: 'rgba(167, 243, 208, 1)', 
                      fontSize: '14px', 
                      fontWeight: '500',
                      flex: 1 
                    }}>
                      📍 {zone}
                    </span>
                    <button
                      onClick={() => {
                        const newName = prompt('Edit zone name:', zone);
                        if (newName && newName.trim() && newName !== zone) {
                          const newZones = [...eventSettings.zones];
                          newZones[index] = newName.trim();
                          setEventSettings({ ...eventSettings, zones: newZones });
                        }
                      }}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#3b82f6',
                        fontSize: '12px',
                        cursor: 'pointer',
                        padding: '4px 8px'
                      }}
                      title="Edit zone name"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Remove "${zone}"? Vendors in this zone will need to be reassigned.`)) {
                          setEventSettings({
                            ...eventSettings,
                            zones: eventSettings.zones.filter((_, i) => i !== index)
                          });
                        }
                      }}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#ef4444',
                        fontSize: '12px',
                        cursor: 'pointer',
                        padding: '4px 8px'
                      }}
                      title="Remove zone"
                    >
                      🗑️ Remove
                    </button>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '12px', fontSize: '13px', color: 'rgba(167, 243, 208, 0.5)' }}>
                📍 These zones appear in the Venue Map and when adding vendors. Changes apply immediately.
              </p>
            </div>

            {/* Load-in Time Slots */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '8px' }}>
                Load-in Time Slots
              </h3>
              <p style={{ fontSize: '13px', color: 'rgba(167, 243, 208, 0.5)', marginBottom: '16px' }}>
                Customize the {eventSettings.loadInTimeSlots.length} quick-select time options for vendor load-in
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '8px' }}>
                {eventSettings.loadInTimeSlots.map((time, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 10px',
                    backgroundColor: 'rgba(51, 65, 85, 0.5)',
                    borderRadius: '8px',
                    border: '1px solid rgba(16, 185, 129, 0.2)'
                  }}>
                    <span style={{ 
                      color: 'rgba(167, 243, 208, 1)', 
                      fontSize: '14px', 
                      fontWeight: '500',
                      flex: 1,
                      fontFamily: 'monospace'
                    }}>
                      🕐 {time}
                    </span>
                    <button
                      onClick={() => {
                        const newTime = prompt('Edit time slot (e.g., "7:15 AM"):', time);
                        if (newTime && newTime.trim() && newTime !== time) {
                          const newSlots = [...eventSettings.loadInTimeSlots];
                          newSlots[index] = newTime.trim();
                          setEventSettings({ ...eventSettings, loadInTimeSlots: newSlots });
                        }
                      }}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#3b82f6',
                        fontSize: '16px',
                        cursor: 'pointer',
                        padding: '2px',
                        lineHeight: 1
                      }}
                      title="Edit time"
                    >
                      ✏️
                    </button>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '12px', fontSize: '13px', color: 'rgba(167, 243, 208, 0.5)' }}>
                ⏰ Click ✏️ to edit any time slot. The number of slots stays at {eventSettings.loadInTimeSlots.length}. These appear when adding vendors.
              </p>
            </div>

            {/* Data Management */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '16px' }}>
                Data Management
              </h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid #3b82f6',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    color: '#3b82f6',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  📊 Export Vendor List
                </button>
                <button
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    border: '1px solid #3b82f6',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    color: '#3b82f6',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  💬 Export Messages
                </button>
                <button
                  onClick={() => {
                    if (confirm('Clear all messages? This cannot be undone.')) {
                      setMessages([]);
                    }
                  }}
                  style={{
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid #ef4444',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    color: '#ef4444',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  🗑️ Clear All Messages
                </button>
              </div>
            </div>

            {/* Stats */}
            <div style={{
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#34d399', marginBottom: '16px' }}>
                Dashboard Statistics
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                <div>
                  <p style={{ color: 'rgba(167, 243, 208, 0.5)', fontSize: '13px', margin: 0 }}>Total Vendors</p>
                  <p style={{ color: '#34d399', fontSize: '28px', fontWeight: 'bold', margin: '4px 0 0 0' }}>{vendors.length}</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(167, 243, 208, 0.5)', fontSize: '13px', margin: 0 }}>Total Messages</p>
                  <p style={{ color: '#34d399', fontSize: '28px', fontWeight: 'bold', margin: '4px 0 0 0' }}>{messages.length}</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(167, 243, 208, 0.5)', fontSize: '13px', margin: 0 }}>Loaded In</p>
                  <p style={{ color: '#10b981', fontSize: '28px', fontWeight: 'bold', margin: '4px 0 0 0' }}>
                    {vendors.filter(v => v.status === 'loaded-in').length}
                  </p>
                </div>
                <div>
                  <p style={{ color: 'rgba(167, 243, 208, 0.5)', fontSize: '13px', margin: 0 }}>Pending</p>
                  <p style={{ color: '#f59e0b', fontSize: '28px', fontWeight: 'bold', margin: '4px 0 0 0' }}>
                    {vendors.filter(v => v.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div style={{
      background: `linear-gradient(to bottom right, ${color}33, ${color}22)`,
      backdropFilter: 'blur(20px)',
      border: `1px solid ${color}4D`,
      borderRadius: 'clamp(12px, 3vw, 16px)',
      padding: 'clamp(16px, 4vw, 24px)',
      boxShadow: `0 10px 40px ${color}1A`,
      minWidth: '150px'
    }}>
      <p style={{ color: 'rgba(167, 243, 208, 0.6)', fontSize: 'clamp(12px, 2.5vw, 14px)', margin: '0 0 4px 0' }}>{title}</p>
      <p style={{ fontSize: 'clamp(28px, 7vw, 36px)', fontWeight: 'bold', color: color, margin: 0 }}>{value}</p>
    </div>
  );
}
