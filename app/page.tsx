"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const submit = async () => {
    if (!file) return alert("Select an image");

    setStatus("Submitting job...");
    setImage(null);

    const form = new FormData();
    form.append("image", file);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: form,
    });

    const text = await res.text();
    if (!text) return alert("Empty response");

    const data = JSON.parse(text);
    setStatus("Job submitted. Waiting...");
    poll(data.jobId);
  };

  const poll = (id: string) => {
    const interval = setInterval(async () => {
      const res = await fetch(`/api/status?id=${id}`);
      const text = await res.text();

      if (!text) return;

      const data = JSON.parse(text);

      if (data.done) {
        clearInterval(interval);
        setImage(data.image); // ✅ URL
        setStatus("Completed ✅");
      } else {
        setStatus(
          data.processing
            ? "⚙️ Processing on GPU..."
            : `⏳ In queue (position ${data.queue})`
        );
      }
    }, 5000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 text-white">

        <h1 className="text-2xl font-bold text-center">
          StableHorde AI Generator
        </h1>
        <p className="text-sm text-center text-white/70 mt-1 mb-6">
          Free • Community-powered • Async AI
        </p>

        <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-white/30 rounded-xl cursor-pointer hover:border-white/60 transition">
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <span className="text-sm text-white/80">
            {file ? `📷 ${file.name}` : "📤 Click to upload image"}
          </span>
        </label>

        <button
          onClick={submit}
          className="w-full mt-5 py-3 rounded-xl font-semibold
          bg-gradient-to-r from-sky-500 to-indigo-600
          hover:from-sky-400 hover:to-indigo-500 transition"
        >
          🚀 Generate Image
        </button>

        {status && (
          <p className="mt-4 text-center text-sm text-white/90">
            {status}
          </p>
        )}

        {image && (
          <div className="mt-6 rounded-xl overflow-hidden shadow-lg">
            <img
              src={image}
              alt="result"
              className="w-full"
            />
          </div>
        )}
      </div>
    </main>
  );
}
