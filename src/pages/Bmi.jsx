import React, { useState } from "react";
import { Link } from "react-router-dom";

// width = share of a scale that runs from 15 to 40
const categories = [
  { name: "Underweight", range: "Below 18.5", max: 18.5, width: "14%", bar: "bg-sky-400", text: "text-sky-700" },
  { name: "Normal weight", range: "18.5 – 24.9", max: 25, width: "26%", bar: "bg-emerald-500", text: "text-emerald-700" },
  { name: "Overweight", range: "25 – 29.9", max: 30, width: "20%", bar: "bg-amber-400", text: "text-amber-700" },
  { name: "Obesity", range: "30 and above", max: Infinity, width: "40%", bar: "bg-rose-500", text: "text-rose-700" },
];

export default function Bmi() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [error, setError] = useState("");

  const calculateBmi = (e) => {
    e.preventDefault();
    const h = Number(height);
    const w = Number(weight);

    if (!(h > 0 && w > 0)) {
      setBmi(null);
      setError("Enter a height and weight greater than 0.");
      return;
    }

    setError("");
    setBmi(w / (h / 100) ** 2);
  };

  const resetBmi = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setError("");
  };

  const result = bmi === null ? null : categories.find((c) => bmi < c.max);
  const pointer = Math.min(Math.max(((bmi - 15) / 25) * 100, 0), 100);

  const inputStyle =
    "mt-1 w-full rounded-xl border-2 border-teal-100 bg-white px-4 py-3 text-2xl font-bold outline-none focus:border-teal-700";

  return (
    <div className="min-h-screen bg-teal-50 text-teal-950 px-4 py-8">
      <div className="mx-auto max-w-lg">
        <Link to="/" className="font-semibold text-teal-700 hover:underline">
          Back to home
        </Link>

        <h1 className="mt-4 mb-6 text-4xl font-black">BMI calculator</h1>

        <form onSubmit={calculateBmi} noValidate>
          <div className="grid grid-cols-2 gap-4">
            <label className="font-semibold">
              Height (cm)
              <input type="number" value={height} placeholder="170"
                onChange={(e) => setHeight(e.target.value)} className={inputStyle} />
            </label>
            <label className="font-semibold">
              Weight (kg)
              <input type="number" value={weight} placeholder="65"
                onChange={(e) => setWeight(e.target.value)} className={inputStyle} />
            </label>
          </div>

          {error && <p role="alert" className="mt-3 font-medium text-rose-700">{error}</p>}

          <div className="mt-5 flex gap-3">
            <button type="submit" className="flex-1 rounded-full bg-teal-900 py-4 font-bold text-white hover:bg-teal-800">
              Calculate BMI
            </button>
            <button type="button" onClick={resetBmi} className="rounded-full border-2 border-teal-900 px-6 font-bold hover:bg-teal-100">
              Reset
            </button>
          </div>
        </form>

        <div className="mt-8 rounded-3xl bg-white p-6">
          {result ? (
            <div aria-live="polite">
              <p className="text-7xl font-black">{bmi.toFixed(1)}</p>
              <p className={`text-xl font-bold ${result.text}`}>{result.name}</p>
            </div>
          ) : (
            <p className="text-teal-700">Your result will appear here.</p>
          )}

          {/* Scale with pointer */}
          <div className="relative mt-8">
            {result && (
              <span className="absolute -top-5 -translate-x-1/2 transition-all duration-500" style={{ left: `${pointer}%` }}>
                ▼
              </span>
            )}
            <div className="flex h-4 overflow-hidden rounded-full">
              {categories.map((c) => (
                <div key={c.name} className={c.bar} style={{ width: c.width }} />
              ))}
            </div>
          </div>

          <ul className="mt-5 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.name} className={`flex items-center gap-3 rounded-lg px-3 py-2 ${result === c ? "bg-teal-100 font-bold" : ""}`}>
                <span className={`h-3 w-3 rounded-full ${c.bar}`} />
                <span className="flex-1">{c.name}</span>
                <span>{c.range}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
