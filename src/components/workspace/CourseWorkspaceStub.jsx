import { useState } from 'react';
import Bolt from 'reicon-react/icons/Bolt';
import FolderOpen from 'reicon-react/icons/FolderOpen';
import History from 'reicon-react/icons/History';
import Users from 'reicon-react/icons/Users';
import { getAccentMeta } from '../../lib/storage';

const TABS = [
  { id: 'roster', label: 'Roster', icon: Users },
  { id: 'groups', label: 'Generate & Board', icon: Bolt },
  { id: 'history', label: 'History', icon: History },
];

export default function CourseWorkspaceStub({
  course,
  isQuickMode,
  onSaveQuickAsCourse,
}) {
  const [activeTab, setActiveTab] = useState('roster');
  const accent = getAccentMeta(course.accent);
  const visibleTabs = isQuickMode ? TABS.filter((tab) => tab.id !== 'history') : TABS;

  return (
    <main className="mx-auto w-full max-w-[1280px] px-[clamp(1rem,3vw,2.25rem)] pt-8 pb-20">
      {/* Course Banner */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            {isQuickMode ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff7e2] px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[#a36f00]">
                <Bolt size={11} weight="Filled" aria-hidden="true" />
                <span>Scratch Session</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.1em] ${accent.soft} ${accent.text}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${accent.bg}`} aria-hidden="true" />
                <span>Course</span>
              </span>
            )}
          </div>
          <h1 className="m-0 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-[-0.035em] text-ink-primary">
            {course.name}
          </h1>
          <p className="m-0 mt-1 text-[0.92rem] text-ink-secondary">
            {course.subtitle || 'Upload a class list or add students manually to begin.'}
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-full border border-ink-primary/8 bg-white p-1 shadow-[0_4px_14px_-10px_rgba(17,17,22,0.12)]"
          role="tablist"
          aria-label="Course workspace sections"
        >
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-[0.82rem] font-semibold transition-colors duration-200 ${
                  selected
                    ? 'bg-brand-plum text-white'
                    : 'text-ink-secondary hover:bg-subtle hover:text-ink-primary'
                }`}
              >
                <Icon size={14} weight="Outline" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Slice 1 Placeholder Surface (Replaced progressively in Slices 2-4) */}
      <section className="rounded-[26px] border border-ink-primary/8 bg-white px-7 py-14 text-center shadow-soft">
        <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-brand-lavender-tint text-brand-plum">
          {activeTab === 'history' ? (
            <History size={22} weight="Outline" aria-hidden="true" />
          ) : activeTab === 'groups' ? (
            <Bolt size={22} weight="Filled" aria-hidden="true" />
          ) : (
            <Users size={22} weight="Outline" aria-hidden="true" />
          )}
        </span>
        <h2 className="m-0 font-display text-[1.35rem] font-bold tracking-[-0.025em] text-ink-primary">
          {activeTab === 'roster'
            ? 'Roster Manager arrives in Slice 2'
            : activeTab === 'groups'
              ? 'Grouping Engine & Board arrive in Slices 3 and 4'
              : 'Course History arrives in Slice 4'}
        </h2>
        <p className="mx-auto mt-2 mb-0 max-w-[490px] text-[0.92rem] leading-[1.6] text-ink-secondary">
          {activeTab === 'roster'
            ? 'You will be able to upload Excel/CSV sheets with column mapping, upload .txt lists or paste raw names with auto-cleanup, and edit 500+ students right here.'
            : activeTab === 'groups'
              ? 'Configure random or balanced splits, choose remainder strategies, assign preset or custom roles, drag or swap students, and pin key members.'
              : 'Saved sessions will appear here so repeat prevention can minimize past pairings on every future round.'}
        </p>

        {isQuickMode && (
          <button
            type="button"
            onClick={onSaveQuickAsCourse}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-plum px-5 py-2.5 font-display text-[0.86rem] font-semibold text-white transition-colors hover:bg-brand-plum-deep"
          >
            <FolderOpen size={15} weight="Outline" aria-hidden="true" />
            <span>Save Quick Group as Course</span>
          </button>
        )}
      </section>
    </main>
  );
}
