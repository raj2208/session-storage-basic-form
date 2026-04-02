"use client";

import React, { useEffect, useState } from "react";

export default function Home() {
  const STORAGE_KEY = "basic-form:data";

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [hasStoredData, setHasStoredData] = useState(false);
  const [showStoredData, setShowStoredData] = useState(false);
  const [storedData, setStoredData] = useState<null | { name: string; text: string }>(
    null,
  );

  useEffect(() => {
    try {
      setHasStoredData(sessionStorage.getItem(STORAGE_KEY) !== null);
    } catch {
      setHasStoredData(false);
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload = { name: name.trim(), text: text.trim() };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setHasStoredData(true);
      setShowStoredData(false);
      setStoredData(null);
    } catch {
      // If storage is blocked, just no-op (button won't appear).
    }
  }

  function handleShowData() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { name?: unknown; text?: unknown };
      setStoredData({
        name: typeof parsed.name === "string" ? parsed.name : "",
        text: typeof parsed.text === "string" ? parsed.text : "",
      });
      setShowStoredData(true);
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="w-full max-w-xl rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Basic form (sessionStorage)
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Submit to store the data in session storage. Then click &quot;Show data&quot; to
          display it.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Shivani"
              className="h-11 w-full rounded-lg border border-black/10 bg-white px-3 text-sm text-zinc-950 outline-none ring-0 placeholder:text-zinc-400 focus:border-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="text"
              className="text-sm font-medium text-zinc-900 dark:text-zinc-100"
            >
              Text
            </label>
            <textarea
              id="text"
              name="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write something…"
              rows={5}
              className="w-full resize-none rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-zinc-950 outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-white"
            >
              Submit
            </button>

            {hasStoredData ? (
              <button
                type="button"
                onClick={handleShowData}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-black/10 bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                Show data
              </button>
            ) : null}
          </div>
        </form>

        {showStoredData && storedData ? (
          <div className="mt-8 rounded-xl border border-black/10 bg-zinc-50 p-4 dark:border-white/10 dark:bg-zinc-900/40">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Data from session storage
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 font-medium text-zinc-700 dark:text-zinc-300">
                  Name
                </dt>
                <dd className="text-zinc-950 dark:text-zinc-50">
                  {storedData.name || <span className="text-zinc-500">(empty)</span>}
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 font-medium text-zinc-700 dark:text-zinc-300">
                  Text
                </dt>
                <dd className="whitespace-pre-wrap text-zinc-950 dark:text-zinc-50">
                  {storedData.text || <span className="text-zinc-500">(empty)</span>}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}
      </main>
    </div>
  );
}
