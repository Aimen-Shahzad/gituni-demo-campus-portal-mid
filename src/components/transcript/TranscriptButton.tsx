"use client";

import { useState } from "react";

export function TranscriptButton() {
  const [status, setStatus] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<boolean>(false);

  async function handleExport(): Promise<void> {
    setDownloading(true);
    setStatus(null);
    try {
      // DEMO-VIOLATION V6: Unmatched API route — /api/transcripts/export does not exist
      const response = await fetch("/api/transcripts/export", {
        method: "GET",
      });
      setStatus(
        response.ok
          ? "Official transcript exported."
          : "Transcript export service unavailable."
      );
    } catch {
      setStatus("Transcript export failed.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => void handleExport()}
        disabled={downloading}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {downloading ? "Exporting..." : "Export Official Transcript"}
      </button>
      {status && <p className="text-sm text-slate-600">{status}</p>}
    </div>
  );
}
