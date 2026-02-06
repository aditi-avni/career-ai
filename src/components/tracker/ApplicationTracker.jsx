import React, { useState } from "react";

const STATUS_OPTIONS = [
  "Saved",
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected"
];

function ApplicationTracker() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Saved",
    link: "",
    notes: ""
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;

    const newApp = {
      id: Date.now().toString(),
      ...form,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setApplications((prev) => [newApp, ...prev]);
    setForm((prev) => ({
      ...prev,
      company: "",
      role: "",
      link: "",
      notes: ""
    }));
  };

  const handleStatusChange = (id, status) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status, updatedAt: new Date().toISOString() } : app
      )
    );
  };

  return (
    <div className="rounded-3xl border border-slate-900 bg-slate-950/90 shadow-lg shadow-slate-950/60 overflow-hidden flex flex-col">
      <div className="px-3 sm:px-4 py-2.5 border-b border-slate-900 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-100">
            Application tracker
          </p>
          <p className="text-[10px] text-slate-500">
            Local only · cleared when you refresh the page
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="px-3 sm:px-4 py-2.5 space-y-2 border-b border-slate-900"
      >
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70"
            placeholder="Company"
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
          />
          <input
            type="text"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70"
            placeholder="Role"
            value={form.role}
            onChange={(e) => handleChange("role", e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <select
            className="w-28 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-1.5 text-[11px] text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500/70"
            value={form.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <input
            type="url"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70"
            placeholder="Job link (optional)"
            value={form.link}
            onChange={(e) => handleChange("link", e.target.value)}
          />
        </div>
        <textarea
          rows={2}
          className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500/70 scrollbar-thin"
          placeholder="Notes (recruiter, referrals, timelines…)"
          value={form.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-900 hover:bg-white transition-colors"
        >
          Add application
        </button>
      </form>

      <div className="flex-1 min-h-[140px] max-h-64 overflow-y-auto px-3 sm:px-4 py-2.5 space-y-2 scrollbar-thin">
        {applications.length === 0 && (
          <p className="text-[11px] text-slate-500">
            No applications yet. As you apply, log each role here to keep a
            lightweight pipeline.
          </p>
        )}

        {applications.map((app) => (
          <div
            key={app.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-[11px] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-slate-100">
                  {app.role} ·{" "}
                  <span className="text-slate-300">{app.company}</span>
                </p>
                <p className="text-[10px] text-slate-500">
                  Created{" "}
                  {new Date(app.createdAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric"
                  })}
                </p>
              </div>
              <select
                className="rounded-full border border-slate-700 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500/70"
                value={app.status}
                onChange={(e) => handleStatusChange(app.id, e.target.value)}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            {app.link && (
              <a
                href={app.link}
                target="_blank"
                rel="noreferrer"
                className="block text-[10px] text-brand-300 hover:text-brand-200 truncate"
              >
                Job link ↗
              </a>
            )}
            {app.notes && (
              <p className="text-[10px] text-slate-300 whitespace-pre-wrap">
                {app.notes}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplicationTracker;

