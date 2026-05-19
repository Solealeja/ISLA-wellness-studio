// ============================================================
// ISLA WELLNESS STUDIO — Shared Data & Auth Module
// isla-data.js — include in every page
// ============================================================

const ISLA = (() => {

  // ── ADMIN CREDENTIALS (change these to yours) ──────────────
  const ADMIN_PHONE  = '0987607696';
  const ADMIN_CEDULA = '1752281764';

  // ── STORAGE KEYS ───────────────────────────────────────────
  const KEYS = {
    users:      'isla_users',
    session:    'isla_session',
    classes:    'isla_classes',
    bookings:   'isla_bookings',
    loyalty:    'isla_loyalty',
  };

  // ── DEFAULT CLASSES DATA ───────────────────────────────────
  const DEFAULT_CLASSES = [
    {
      id: 'cls1',
      name: 'Vinyasa Advance',
      category: 'Yoga',
      tag: 'Power Flow',
      instructor: 'Elena M.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAis4qm8zonNSF00d9HL940C3Glt8LxcK4bBoRjiFxDGQ7yhU8XmRUm8KuWH_i_u0mPgz8TzTxleUmASz7jKHd_H6h46v4E4ofy4-BjpfzOUm_hNXsm8eOGHGHCrjT6DT30oR9PgR62GyBs-iw_cpG8mWa-mhrWn5fk4lW0UQU74il5whI7s47XkibJBf7csUmNpV4qwbhp3N_R2MEbf8XUVhEVJn8aTv_8HQrJvseSLLT6hqrpspXS_W36LGQ4HPWgOQtEUvDDZcA',
      time: '08:30 AM',
      days: 'Lun, Mié, Vie',
      duration: 60,
      capacity: 18,
      room: 'Main Studio',
      cover: '',
    },
    {
      id: 'cls2',
      name: 'ISLA HIIT 45',
      category: 'HIIT',
      tag: 'High Intensity',
      instructor: 'David R.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgVShtTUEX1eqGclqDZmnbfEYiuHvjFZTXPC74Di2ZZn5BTSvq3NFkC9qLCnlyKDasmzTj5jzKojl4VDb4-l8Hjz6opP6c9UvDN9LXWTFvTyWg1u_lu9aYk8bOuqIuXal0CbojwJpVQeioLnnMmd_S1QflvzIfbIOd422XRs21SAAytXJxmasxZ9vj390yidT6FAtQEI92vSIW4JGxjvGnrvzeThTP1kYTqAWyNefsxw2uOJ6647UaSBbIJb-LBbvR04B8_lsiglQ',
      time: '10:00 AM',
      days: 'Mar, Jue',
      duration: 45,
      capacity: 20,
      room: 'The Cave',
      cover: '',
    },
    {
      id: 'cls3',
      name: 'Core Pilates',
      category: 'Pilates',
      tag: 'Alignment',
      instructor: 'Sofia L.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcfteHbVi14Nol6DhbiOujgS7XchjMz2c79XtzwMafdqcIvuJfN-FhXcv_mTGv1hs1QtFIR-vJqm1LWq6rO7J442bg0qFF9BnCPywwMGl-wi2Z8GmjPQSdU4odaWyosWfsgLisMdEfrD6RWP3ptfA1mdLCoVk1zOFp5bviba5_BsUYbWIFvHT1sdGtl9uVKhrZc3I2QF_FFY38pt3GWsdP61r98_cmu_-DDWarKXzCe3VQXU2yvr9y1NgNeUnSTvrVY9h9hwFuaVo',
      time: '12:30 PM',
      days: 'Diario',
      duration: 50,
      capacity: 15,
      room: 'Zen Garden',
      cover: '',
    },
    {
      id: 'cls4',
      name: 'Yin & Sound',
      category: 'Meditación',
      tag: 'Soul Session',
      instructor: 'Marc V.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBVYvF_aaKNENR49pi8m0vi6vaQECbzv1pBgloRPyb0WmQm09HwUExpKuhXT7ifqn5VOIZCo4DnC8O9M_Acce-KRJ6aL-4NsfXfb6XVWdZsI_P-pAQzfWW7buu26Q1cUzQTA3Gs-9OtLNduXqNRAf_GWPMJBMNVGyQcfyksxeKsibeXj-nmkar2hS-hz3_GXIAfkFkTyGaPZq_QqvBGOzybf8izJ7G8j7CX0-BWwohJmMrJk8JJj_0ajYyAArFFFV_0Hdiz0dOhhU',
      time: '05:00 PM',
      days: 'Mié, Vie',
      duration: 75,
      capacity: 12,
      room: 'Zen Garden',
      cover: '',
    },
    {
      id: 'cls5',
      name: 'Functional',
      category: 'HIIT',
      tag: 'Strength',
      instructor: 'Carla G.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUkkKV5X3zWa9kUYVbzTvhM5EwP61E7RUhd1BGfUG9z506rDqGrk6zMVUIXKVqZEATkF88shFRrS_84F2nWLPErVhl5j9BIRAJ6RpzE0u4g6VzcbRosIbRAlu5QwNeh067qtIEfmovyR06PnrXR-_Huuz9oJ0cwkzJsAryrMRoXl0g8cUBoMQdoY9RIyhbZXw3RTd-ivuh1axLeaSBIRiHC34vT4PolXQIyQX-5XZlh98CqS48DBYvcOTkmwmRigjTgwmAH5NBEuQ',
      time: '06:30 PM',
      days: 'Lun, Mié, Vie',
      duration: 45,
      capacity: 20,
      room: 'Main Studio',
      cover: '',
    },
    {
      id: 'cls6',
      name: 'Soft Pilates',
      category: 'Pilates',
      tag: 'Renewal',
      instructor: 'Paula S.',
      instructorPhoto: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0zeoN05US4X7mhBrtRYvce-0WjwcRic5TQhTSQAQh8kwGtkJM0h9Fn4o0QwDORR2zToBqvXXRk-DAuDzP4WP4WkbbO9BfWp7OMOgTAeE1N-3fS8Mb9QLphQXulaXMmyK1UDpLJIhjdta1st7Ugukl3p07Hck8PqIVJVjvJNsHBaa2K7qDQrbYb6Ovr6OQk63s98SuR-6b1aWrv1DCZWI_pecNRm-LLGai0QHc3dH7FnxlmDnAh7sp8e7qrdYhArT5RcqSk9BbwlA',
      time: '07:45 PM',
      days: 'Mar, Jue, Sáb',
      duration: 60,
      capacity: 15,
      room: 'Main Studio',
      cover: '',
    },
  ];

  // ── AUTH ───────────────────────────────────────────────────
  function login(phone, cedula) {
    // Admin check
    if (phone === ADMIN_PHONE && cedula === ADMIN_CEDULA) {
      const session = { role: 'admin', phone, name: 'Administrador', loginAt: Date.now() };
      localStorage.setItem(KEYS.session, JSON.stringify(session));
      return { ok: true, role: 'admin' };
    }
    // User check
    const users = getUsers();
    const user = users.find(u => u.phone === phone && u.cedula === cedula);
    if (user) {
      const session = { role: 'user', phone, name: user.name, loginAt: Date.now() };
      localStorage.setItem(KEYS.session, JSON.stringify(session));
      return { ok: true, role: 'user' };
    }
    return { ok: false };
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
    window.location.href = 'index.html';
  }

  function getSession() {
    try { return JSON.parse(localStorage.getItem(KEYS.session)); } catch { return null; }
  }

  function requireLogin() {
    const s = getSession();
    if (!s) { window.location.href = 'index.html'; return null; }
    return s;
  }

  function requireAdmin() {
    const s = requireLogin();
    if (s && s.role !== 'admin') { window.location.href = 'explorar.html'; return null; }
    return s;
  }

  // ── USERS ──────────────────────────────────────────────────
  function getUsers() {
    try { return JSON.parse(localStorage.getItem(KEYS.users)) || []; } catch { return []; }
  }

  function registerUser(name, phone, cedula) {
    const users = getUsers();
    if (users.find(u => u.phone === phone)) return { ok: false, msg: 'Este teléfono ya está registrado.' };
    users.push({ name, phone, cedula, joinedAt: Date.now(), loyaltyPoints: 0, classes: 16 });
    localStorage.setItem(KEYS.users, JSON.stringify(users));
    return { ok: true };
  }

  // ── CLASSES ────────────────────────────────────────────────
  function getClasses() {
    const stored = localStorage.getItem(KEYS.classes);
    if (!stored) {
      localStorage.setItem(KEYS.classes, JSON.stringify(DEFAULT_CLASSES));
      return DEFAULT_CLASSES;
    }
    try { return JSON.parse(stored); } catch { return DEFAULT_CLASSES; }
  }

  function saveClasses(classes) {
    localStorage.setItem(KEYS.classes, JSON.stringify(classes));
  }

  function addClass(cls) {
    const classes = getClasses();
    cls.id = 'cls_' + Date.now();
    classes.push(cls);
    saveClasses(classes);
    return cls;
  }

  function updateClass(id, data) {
    const classes = getClasses();
    const idx = classes.findIndex(c => c.id === id);
    if (idx === -1) return false;
    classes[idx] = { ...classes[idx], ...data };
    saveClasses(classes);
    return true;
  }

  function deleteClass(id) {
    const classes = getClasses().filter(c => c.id !== id);
    saveClasses(classes);
  }

  function getClassById(id) {
    return getClasses().find(c => c.id === id) || null;
  }

  // ── BOOKINGS ───────────────────────────────────────────────
  function getBookings(phone) {
    try {
      const all = JSON.parse(localStorage.getItem(KEYS.bookings)) || {};
      return all[phone] || [];
    } catch { return []; }
  }

  function bookClass(phone, classId) {
    try {
      const all = JSON.parse(localStorage.getItem(KEYS.bookings)) || {};
      if (!all[phone]) all[phone] = [];
      if (all[phone].find(b => b.classId === classId)) return { ok: false, msg: 'Ya tienes esta clase agendada.' };
      all[phone].push({ classId, bookedAt: Date.now() });
      localStorage.setItem(KEYS.bookings, JSON.stringify(all));
      // Award loyalty point
      addLoyaltyPoints(phone, 10);
      return { ok: true };
    } catch { return { ok: false, msg: 'Error al agendar.' }; }
  }

  function cancelBooking(phone, classId) {
    try {
      const all = JSON.parse(localStorage.getItem(KEYS.bookings)) || {};
      if (!all[phone]) return;
      all[phone] = all[phone].filter(b => b.classId !== classId);
      localStorage.setItem(KEYS.bookings, JSON.stringify(all));
    } catch {}
  }

  // ── LOYALTY ────────────────────────────────────────────────
  function getLoyaltyPoints(phone) {
    try {
      const data = JSON.parse(localStorage.getItem(KEYS.loyalty)) || {};
      return data[phone] || 0;
    } catch { return 0; }
  }

  function addLoyaltyPoints(phone, pts) {
    try {
      const data = JSON.parse(localStorage.getItem(KEYS.loyalty)) || {};
      data[phone] = (data[phone] || 0) + pts;
      localStorage.setItem(KEYS.loyalty, JSON.stringify(data));
    } catch {}
  }

  // ── STATS (admin) ──────────────────────────────────────────
  function getStats() {
    try {
      const all = JSON.parse(localStorage.getItem(KEYS.bookings)) || {};
      let total = 0;
      Object.values(all).forEach(arr => total += arr.length);
      return {
        agendados: total,
        checkins: Math.floor(total * 0.88),
        noShows: Math.floor(total * 0.12),
        users: getUsers().length,
      };
    } catch { return { agendados: 0, checkins: 0, noShows: 0, users: 0 }; }
  }

  // ── PUBLIC API ─────────────────────────────────────────────
  return {
    login, logout, getSession, requireLogin, requireAdmin,
    getUsers, registerUser,
    getClasses, addClass, updateClass, deleteClass, getClassById,
    getBookings, bookClass, cancelBooking,
    getLoyaltyPoints, addLoyaltyPoints,
    getStats,
  };

})();
