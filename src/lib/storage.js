export const STORAGE_KEY = 'grup:v1:state';
export const SCHEMA_VERSION = 1;

export const DEFAULT_ROLES = [
  { id: 'role_leader', label: 'Leader', enabled: true },
  { id: 'role_secretary', label: 'Secretary', enabled: true },
  { id: 'role_presenter', label: 'Presenter', enabled: true },
  { id: 'role_coordinator', label: 'Coordinator', enabled: true },
];

export const COURSE_ACCENTS = [
  { id: 'plum', label: 'Plum', bg: 'bg-[#351264]', soft: 'bg-[#f3effd]', text: 'text-[#351264]', dot: '#351264' },
  { id: 'cobalt', label: 'Cobalt', bg: 'bg-[#1e6bf1]', soft: 'bg-[#eef4ff]', text: 'text-[#1e6bf1]', dot: '#1e6bf1' },
  { id: 'gold', label: 'Gold', bg: 'bg-[#f0a800]', soft: 'bg-[#fff7e2]', text: 'text-[#9e6c00]', dot: '#f0a800' },
  { id: 'magenta', label: 'Magenta', bg: 'bg-[#b30e4b]', soft: 'bg-[#fdeef4]', text: 'text-[#b30e4b]', dot: '#b30e4b' },
  { id: 'violet', label: 'Violet', bg: 'bg-[#5b46c8]', soft: 'bg-[#f2efff]', text: 'text-[#5b46c8]', dot: '#5b46c8' },
  { id: 'emerald', label: 'Teal', bg: 'bg-[#1b9e84]', soft: 'bg-[#e8f8f5]', text: 'text-[#137965]', dot: '#1b9e84' },
];

export function getAccentMeta(accentId) {
  return COURSE_ACCENTS.find((item) => item.id === accentId) || COURSE_ACCENTS[0];
}

export function createId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function createEmptyState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    courses: [],
  };
}

function normalizeRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) {
    return DEFAULT_ROLES.map((role) => ({ ...role }));
  }
  return roles
    .filter((role) => role && typeof role.label === 'string' && role.label.trim())
    .map((role) => ({
      id: typeof role.id === 'string' ? role.id : createId('role'),
      label: role.label.trim(),
      enabled: role.enabled !== false,
    }));
}

function normalizeCourse(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.name !== 'string' || !raw.name.trim()) {
    return null;
  }
  const now = new Date().toISOString();
  return {
    id: typeof raw.id === 'string' ? raw.id : createId('crs'),
    name: raw.name.trim(),
    subtitle: typeof raw.subtitle === 'string' ? raw.subtitle.trim() : '',
    accent: COURSE_ACCENTS.some((a) => a.id === raw.accent) ? raw.accent : 'plum',
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now,
    customAttributes: Array.isArray(raw.customAttributes)
      ? raw.customAttributes.filter((col) => typeof col === 'string' && col.trim())
      : [],
    roster: Array.isArray(raw.roster) ? raw.roster : [],
    roles: normalizeRoles(raw.roles),
    sessions: Array.isArray(raw.sessions) ? raw.sessions : [],
  };
}

export function loadWorkspaceState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.courses)) {
      return createEmptyState();
    }
    return {
      schemaVersion: SCHEMA_VERSION,
      courses: parsed.courses.map(normalizeCourse).filter(Boolean),
    };
  } catch {
    return createEmptyState();
  }
}

export function saveWorkspaceState(state) {
  try {
    const payload = {
      schemaVersion: SCHEMA_VERSION,
      courses: Array.isArray(state?.courses) ? state.courses : [],
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch (error) {
    const isQuota =
      error &&
      (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    return { ok: false, error: isQuota ? 'quota' : 'unknown' };
  }
}

export function createCourseObject({ name, subtitle = '', accent = 'plum' }) {
  const now = new Date().toISOString();
  return {
    id: createId('crs'),
    name: name.trim(),
    subtitle: subtitle.trim(),
    accent: COURSE_ACCENTS.some((a) => a.id === accent) ? accent : 'plum',
    createdAt: now,
    updatedAt: now,
    customAttributes: [],
    roster: [],
    roles: DEFAULT_ROLES.map((role) => ({ ...role })),
    sessions: [],
  };
}

export function createQuickCourseObject() {
  const now = new Date().toISOString();
  return {
    id: 'quick_scratch',
    name: 'Quick Group',
    subtitle: 'Temporary session (save as a course anytime to keep history)',
    accent: 'gold',
    createdAt: now,
    updatedAt: now,
    customAttributes: [],
    roster: [],
    roles: DEFAULT_ROLES.map((role) => ({ ...role })),
    sessions: [],
    isQuick: true,
  };
}

export function duplicateCourseObject(course) {
  const now = new Date().toISOString();
  return {
    ...course,
    id: createId('crs'),
    name: `${course.name} (Copy)`,
    createdAt: now,
    updatedAt: now,
    roster: course.roster.map((student) => ({
      ...student,
      custom: student.custom ? { ...student.custom } : {},
    })),
    roles: course.roles.map((role) => ({ ...role })),
    customAttributes: [...(course.customAttributes || [])],
    sessions: [],
  };
}

export function validateBackupPayload(parsed) {
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.courses)) {
    return { ok: false, message: 'This file is not a valid Grüp backup JSON.' };
  }
  const courses = parsed.courses.map(normalizeCourse).filter(Boolean);
  return {
    ok: true,
    state: {
      schemaVersion: SCHEMA_VERSION,
      courses,
    },
    count: courses.length,
  };
}

export function downloadJsonBackup(state) {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const blob = new Blob(
    [
      JSON.stringify(
        {
          app: 'grup',
          exportedAt: new Date().toISOString(),
          schemaVersion: SCHEMA_VERSION,
          courses: state.courses,
        },
        null,
        2
      ),
    ],
    { type: 'application/json' }
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `grup-backup-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatRelativeTime(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Just now';

  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
