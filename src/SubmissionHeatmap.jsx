import React, { useMemo } from "react";
import { Activity } from "lucide-react";
import { useCodolioCalendar } from "./liveData";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function dateFromCodolioKey(rawKey) {
  if (/^\d{4}-\d{2}-\d{2}/.test(rawKey)) {
    const [year, month, day] = rawKey.slice(0, 10).split("-").map(Number);
    return new Date(year, month - 1, day);
  }
  const timestamp = Number(rawKey);
  if (!Number.isFinite(timestamp)) return null;
  const date = new Date((timestamp > 1e12 ? timestamp : timestamp * 1000));
  return Number.isNaN(date.getTime()) ? null : date;
}

function submissionLevel(count, maximum) {
  if (!count) return 0;
  const ratio = count / Math.max(1, maximum);
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function formatSubmissionCount(count) {
  return `${count} submission${count === 1 ? "" : "s"}`;
}

export default function SubmissionHeatmap() {
  const { data, loading, error } = useCodolioCalendar();
  const year = new Date().getFullYear();

  const stats = useMemo(() => {
    const byDate = new Map();
    for (const [rawKey, rawCount] of Object.entries(data?.calendar || {})) {
      const date = dateFromCodolioKey(rawKey);
      if (!date) continue;
      const key = dateKey(date);
      byDate.set(key, (byDate.get(key) || 0) + (Number(rawCount) || 0));
    }

    const activeDates = [...byDate.entries()].filter(([, count]) => count > 0).map(([key]) => key).sort();
    const active = new Set(activeDates);
    const current = new Date();
    current.setHours(0, 0, 0, 0);
    let cursor = new Date(current);
    if (!active.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let currentStreak = 0;
    while (active.has(dateKey(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    let maxStreak = 0;
    let run = 0;
    let previous = null;
    for (const key of activeDates) {
      const [y, m, d] = key.split("-").map(Number);
      const day = new Date(y, m - 1, d).getTime();
      run = previous !== null && day - previous === 86400000 ? run + 1 : 1;
      maxStreak = Math.max(maxStreak, run);
      previous = day;
    }

    return {
      byDate,
      submissions: [...byDate.entries()].reduce((sum, [key, count]) => sum + (key.startsWith(`${year}-`) ? count : 0), 0),
      maxStreak,
      currentStreak,
    };
  }, [data, year]);

  const { weeks, monthMarkers, maximum } = useMemo(() => {
    const firstDay = new Date(year, 0, 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const days = Array.from({ length: mondayOffset }, () => null);
    const current = new Date(year, 0, 1);
    const lastDay = new Date(year, 11, 31);
    const markers = [];
    while (current <= lastDay) {
      const key = dateKey(current);
      if (current.getDate() === 1) markers.push({ week: Math.floor(days.length / 7), label: MONTHS[current.getMonth()] });
      days.push({ key, count: stats.byDate.get(key) || 0 });
      current.setDate(current.getDate() + 1);
    }
    while (days.length % 7) days.push(null);
    const grouped = Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
    const maxCount = Math.max(1, ...days.filter(Boolean).map(day => day.count));
    return { weeks: grouped, monthMarkers: markers, maximum: maxCount };
  }, [year, stats]);

  if (!data) return <div className="submission-unavailable"><Activity size={17}/><span>{loading ? "Loading Codolio activity…" : error || "Codolio activity is unavailable."}</span></div>;

  return <div className="submission-heatmap">
    <div className="submission-metrics">
      <span>Submissions <b>{stats.submissions.toLocaleString()}</b></span>
      <span>Max streak <b>{stats.maxStreak}</b></span>
      <span>Current streak <b>{stats.currentStreak}</b></span>
    </div>
    <div className="submission-calendar-scroll" aria-label={`${stats.submissions} Codolio submissions in ${year}`}>
      <div className="submission-calendar">
        <div className="submission-months" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
          {monthMarkers.map(marker => <span key={`${marker.week}-${marker.label}`} style={{ gridColumn: marker.week + 1 }}>{marker.label}</span>)}
        </div>
        <div className="submission-weeks" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
          {weeks.map((week, index) => <div className="submission-week" key={index}>
            {week.map((day, dayIndex) => day ? <span key={day.key} className={`submission-cell level-${submissionLevel(day.count, maximum)}`} title={`${day.key}: ${formatSubmissionCount(day.count)}`} aria-label={`${day.key}: ${formatSubmissionCount(day.count)}`}/> : <span className="submission-cell submission-cell-empty" key={`empty-${index}-${dayIndex}`}/>) }
          </div>)}
        </div>
      </div>
      <div className="submission-legend"><span>Less</span><i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/><i className="level-4"/><span>More</span></div>
    </div>
  </div>;
}
