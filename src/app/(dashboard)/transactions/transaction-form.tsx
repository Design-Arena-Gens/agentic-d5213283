"use client";

import { useState } from "react";

export function NewTransactionForm() {
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, amount: Number(amount), category, note, date: new Date(date).toISOString() }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Failed to create transaction");
      return;
    }
    setAmount(0);
    setCategory("");
    setNote("");
    window.location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-3 md:grid-cols-6">
      <div className="md:col-span-1">
        <label className="mb-1 block text-sm">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <div className="md:col-span-1">
        <label className="mb-1 block text-sm">Amount</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(parseFloat(e.target.value))}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>
      <div className="md:col-span-1">
        <label className="mb-1 block text-sm">Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm">Note</label>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>
      <div className="md:col-span-1">
        <label className="mb-1 block text-sm">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>
      <div className="md:col-span-6 flex items-center gap-3">
        <button
          type="submit"
          className="rounded-md bg-[color:var(--primary)] px-3 py-2 text-white hover:opacity-90 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    </form>
  );
}
