import React, { useMemo } from "react";
import { Activity, ExternalLink } from "lucide-react";
import { profile } from "./data";
import { useCodolioCalendar } from "./liveData";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function level(count, maximum) {
  if (!count) return 0;
  const ratio = count / Math.max(1, maximum);
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

export default function SubmissionHeatmap() {
  const { data, loading, error } = useCodolioCalendar();
  const year = data?.year || new Date().getFullYear();
  const { weeks, monthMarkers, maximum } = useMemo(() => {
    const firstDay = new Date(year, 0, 1);
    const days = Array.from({ length: firstDay.getDay() }, () => null);
    const current = new Date(year, 0, 1);
    const lastDay = new Date(year, 11, 31);
    const markers = [];
    while (current <= lastDay) {
      const key = dateKey(current);
      if (current.getDate() === 1) markers.push({ week: Math.floor(days.length / 7), label: MONTHS[current.getMonth()] });
      days.push({ key, count: data?.calendar?.[key] || 0 });
      current.setDate(current.getDate() + 1);
    }
    while (days.length % 7) days.push(null);
    const grouped = Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, week * 7 + 7));
    const maxCount = Math.max(1, ...days.filter(Boolean).map(day => day.count));
    return { weeks: grouped, monthMarkers: markers, maximum: maxCount };
  }, [year, data]);

  return <div className="submission-panel">
    <div className="submission-panel-head">
      <div className="submission-metrics">
        <span>Submissions <b>{data ? data.submissions.toLocaleString() : loading ? "…" : "—"}</b></span>
        <span>Max. Streak <b>{data ? data.maxStreak : loading ? "…" : "—"}</b></span>
        <span>Current. Streak <b>{data ? data.currentStreak : loading ? "…" : "—"}</b></span>
      </div>
      <div className="submission-period">Current <span aria-hidden="true">⌄</span></div>
      <a href={profile.codolio} target="_blank" rel="noreferrer" aria-label="Open Codolio profile"><ExternalLink size={15}/></a>
    </div>

    {data ? <div className="submission-calendar-scroll" aria-label={`${data.submissions} Codolio submissions in ${year}`}>
      <div className="submission-calendar">
        <div className="submission-months" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
          {monthMarkers.map(marker => <span key={`${marker.week}-${marker.label}`} style={{ gridColumn: marker.week + 1 }}>{marker.label}</span>)}
        </div>
        <div className="submission-weeks" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(12px, 1fr))` }}>
          {weeks.map((week, index) => <div className="submission-week" key={index}>
            {week.map((day, dayIndex) => day ? <span key={day.key} className={`submission-cell level-${level(day.count, maximum)}`} title={`${day.key}: ${day.count} submissions`} aria-label={`${day.key}: ${day.count} submissions`}/> : <span className="submission-cell submission-cell-empty" key={`empty-${index}-${dayIndex}`}/>)}
          </div>)}
        </div>
      </div>
      <div className="submission-legend"><span>Less</span><i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/><i className="level-4"/><span>More</span></div>
    </div> : <div className="submission-unavailable"><Activity size={19}/><span>{loading ? "Loading Codolio activity…" : error || "Codolio activity is unavailable."}</span><a href={profile.codolio} target="_blank" rel="noreferrer">View profile <ExternalLink size={12}/></a></div>}
  </div>;
}
