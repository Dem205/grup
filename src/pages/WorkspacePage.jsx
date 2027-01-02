import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CheckCircle from 'reicon-react/icons/CheckCircle';
import HalftoneDefs from '../components/common/HalftoneDefs';
import WorkspaceHeader from '../components/workspace/WorkspaceHeader';
import DashboardView from '../components/workspace/DashboardView';
import CourseWorkspaceStub from '../components/workspace/CourseWorkspaceStub';
import CourseModal from '../components/workspace/CourseModal';
import ConfirmModal from '../components/workspace/ConfirmModal';
import {
  createCourseObject,
  createQuickCourseObject,
  downloadJsonBackup,
  duplicateCourseObject,
  loadWorkspaceState,
  saveWorkspaceState,
  validateBackupPayload,
} from '../lib/storage';

export default function WorkspacePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [state, setState] = useState(() => loadWorkspaceState());
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [quickCourse, setQuickCourse] = useState(null);
  const [storageWarning, setStorageWarning] = useState('');
  const [toast, setToast] = useState(null);

  // Modals
  const [courseModal, setCourseModal] = useState({
    open: false,
    mode: 'create',
    targetCourse: null,
    promoteQuick: false,
  });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist every course state update to localStorage safely
  useEffect(() => {
    const result = saveWorkspaceState(state);
    if (!result.ok) {
      setStorageWarning(
        result.error === 'quota'
          ? 'Browser storage is full. Export a JSON backup and delete older courses to free space.'
          : 'Changes could not be saved in this browser session.'
      );
    } else if (storageWarning) {
      setStorageWarning('');
    }
  }, [state]);

  // Honor /app#quick deep links from landing page
  useEffect(() => {
    if (location.hash === '#quick') {
      setSelectedCourseId(null);
      setQuickCourse((prev) => prev || createQuickCourseObject());
    }
  }, [location.hash]);

  const activeCourse = quickCourse
    ? quickCourse
    : state.courses.find((course) => course.id === selectedCourseId) || null;
  const isQuickMode = Boolean(quickCourse && activeCourse?.id === quickCourse.id);

  const openDashboard = () => {
    setSelectedCourseId(null);
    setQuickCourse(null);
    if (location.hash) navigate('/app', { replace: true });
  };

  const openQuickGroup = () => {
    setSelectedCourseId(null);
    setQuickCourse(createQuickCourseObject());
    navigate('/app#quick', { replace: true });
  };

  const openCourse = (courseId) => {
    setQuickCourse(null);
    setSelectedCourseId(courseId);
    if (location.hash) navigate('/app', { replace: true });
  };

  const handleCourseModalSubmit = ({ name, subtitle, accent }) => {
    if (courseModal.promoteQuick && quickCourse) {
      const saved = createCourseObject({ name, subtitle, accent });
      saved.roster = [...quickCourse.roster];
      saved.roles = [...quickCourse.roles];
      saved.customAttributes = [...(quickCourse.customAttributes || [])];
      setState((prev) => ({
        ...prev,
        courses: [saved, ...prev.courses],
      }));
      setQuickCourse(null);
      setSelectedCourseId(saved.id);
      navigate('/app', { replace: true });
      setCourseModal({ open: false, mode: 'create', targetCourse: null, promoteQuick: false });
      showToast(`Saved "${saved.name}" to your courses.`);
      return;
    }

    if (courseModal.mode === 'edit' && courseModal.targetCourse) {
      const targetId = courseModal.targetCourse.id;
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        courses: prev.courses.map((course) =>
          course.id === targetId
            ? { ...course, name, subtitle, accent, updatedAt: now }
            : course
        ),
      }));
      setCourseModal({ open: false, mode: 'create', targetCourse: null, promoteQuick: false });
      showToast(`Updated "${name}".`);
      return;
    }

    const created = createCourseObject({ name, subtitle, accent });
    setState((prev) => ({
      ...prev,
      courses: [created, ...prev.courses],
    }));
    setCourseModal({ open: false, mode: 'create', targetCourse: null, promoteQuick: false });
    openCourse(created.id);
    showToast(`Created "${created.name}".`);
  };

  const handleDuplicateCourse = (course) => {
    const copy = duplicateCourseObject(course);
    setState((prev) => ({
      ...prev,
      courses: [copy, ...prev.courses],
    }));
    showToast(`Duplicated "${course.name}".`);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const deletedName = deleteTarget.name;
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((course) => course.id !== deleteTarget.id),
    }));
    if (selectedCourseId === deleteTarget.id) {
      setSelectedCourseId(null);
    }
    setDeleteTarget(null);
    showToast(`Deleted "${deletedName}".`);
  };

  const handleExportBackup = () => {
    if (state.courses.length === 0) return;
    downloadJsonBackup(state);
    showToast('Backup downloaded as JSON.');
  };

  const handleRestoreFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateBackupPayload(parsed);
      if (!check.ok) {
        showToast(check.message, 'error');
        return;
      }

      // Merge restored courses safely by id (keeps existing non-conflicting courses)
      setState((prev) => {
        const byId = new Map(prev.courses.map((c) => [c.id, c]));
        check.state.courses.forEach((course) => byId.set(course.id, course));
        return {
          ...prev,
          courses: Array.from(byId.values()),
        };
      });
      showToast(
        `Restored ${check.count} ${check.count === 1 ? 'course' : 'courses'} from backup.`
      );
    } catch {
      showToast('Could not read that JSON backup file.', 'error');
    }
  };

  return (
    <div className="workspace-shell min-h-svh bg-subtle text-ink-primary">
      <HalftoneDefs />
      <WorkspaceHeader
        activeCourse={activeCourse}
        isQuickMode={isQuickMode}
        courseCount={state.courses.length}
        onBackToDashboard={openDashboard}
        onSaveQuickAsCourse={() =>
          setCourseModal({
            open: true,
            mode: 'create',
            targetCourse: null,
            promoteQuick: true,
          })
        }
        onExportBackup={handleExportBackup}
        onTriggerRestore={() => fileInputRef.current?.click()}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={handleRestoreFileChange}
      />

      {storageWarning && (
        <div className="mx-auto mt-4 w-full max-w-[1280px] px-[clamp(1rem,3vw,2.25rem)]">
          <div className="rounded-[16px] border border-accent-rose/25 bg-[#fdeef4] px-4 py-3 text-[0.86rem] font-medium text-[#9e1647]">
            {storageWarning}
          </div>
        </div>
      )}

      {activeCourse ? (
        <CourseWorkspaceStub
          course={activeCourse}
          isQuickMode={isQuickMode}
          onSaveQuickAsCourse={() =>
            setCourseModal({
              open: true,
              mode: 'create',
              targetCourse: null,
              promoteQuick: true,
            })
          }
        />
      ) : (
        <DashboardView
          courses={state.courses}
          onCreateCourse={() =>
            setCourseModal({
              open: true,
              mode: 'create',
              targetCourse: null,
              promoteQuick: false,
            })
          }
          onOpenCourse={openCourse}
          onOpenQuickGroup={openQuickGroup}
          onEditCourse={(course) =>
            setCourseModal({
              open: true,
              mode: 'edit',
              targetCourse: course,
              promoteQuick: false,
            })
          }
          onDuplicateCourse={handleDuplicateCourse}
          onDeleteCourse={(course) => setDeleteTarget(course)}
          onTriggerRestore={() => fileInputRef.current?.click()}
        />
      )}

      <CourseModal
        open={courseModal.open}
        mode={courseModal.mode}
        initialCourse={courseModal.targetCourse}
        titleOverride={courseModal.promoteQuick ? 'Save Quick Group as a course' : ''}
        submitLabelOverride={courseModal.promoteQuick ? 'Save course' : ''}
        onClose={() =>
          setCourseModal({
            open: false,
            mode: 'create',
            targetCourse: null,
            promoteQuick: false,
          })
        }
        onSubmit={handleCourseModalSubmit}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name || ''}"?`}
        description="This removes the course, its saved roster, and all past group sessions from this browser. Export a backup first if you might need it later."
        confirmLabel="Delete course"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Lightweight Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
        >
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-[0.84rem] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(17,17,22,0.45)] ${
              toast.tone === 'error' ? 'bg-accent-rose' : 'bg-ink-primary'
            }`}
          >
            {toast.tone !== 'error' && (
              <CheckCircle size={16} weight="Filled" color="#56dfc4" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
