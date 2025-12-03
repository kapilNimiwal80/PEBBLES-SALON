"use client";

export default function ProgressBar({ duration = 4000 }) {
  return (
    <div className="progress-wrap">
      <div className="progress-track">
        <div className="progress-fill" style={{ animationDuration: `${duration}ms` }} />
      </div>
    </div>
  );
}
