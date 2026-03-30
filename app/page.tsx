"use client";
import { useState } from "react";

const ACCENT = "hsl(75, 70%, 50%)";

export default function InsuranceAuditPage() {
  const [age, setAge] = useState("");
  const [income, setIncome] = useState("");
  const [dependents, setDependents] = useState("");
  const [assets, setAssets] = useState("");
  const [debt, setDebt] = useState("");
  const [homeowner, setHomeowner] = useState("Renting");
  const [lifeInsurance, setLifeInsurance] = useState("");
  const [healthInsurance, setHealthInsurance] = useState("");
  const [disabilityInsurance, setDisabilityInsurance] = useState("");
  const [autoInsurance, setAutoInsurance] = useState("");
  const [umbrellaCoverage, setUmbrellaCoverage] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ age, income, dependents, assets, debt, homeowner, lifeInsurance, healthInsurance, disabilityInsurance, autoInsurance, umbrellaCoverage }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch {
      setOutput("Error generating audit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>AI Insurance Coverage Audit</h1>
          <p className="text-gray-400">Identify gaps in your insurance coverage across life, health, disability, and property</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-200">Your Insurance Profile</h2>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Age</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="40" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Income ($)</label>
                <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="120000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide"># Dependents</label>
                <input type="number" value={dependents} onChange={(e) => setDependents(e.target.value)} placeholder="3" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Total Assets ($)</label>
                <input type="number" value={assets} onChange={(e) => setAssets(e.target.value)} placeholder="800000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-wide">Total Debt ($)</label>
                <input type="number" value={debt} onChange={(e) => setDebt(e.target.value)} placeholder="350000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide">Homeowner / Renter</label>
              <select value={homeowner} onChange={(e) => setHomeowner(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                {["Renting", "Homeowner", "Homeowner with mortgage", "Multiple properties"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <h3 className="text-sm font-semibold text-gray-300 mb-3">Current Coverage</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Life Insurance ($)</label>
                  <input type="number" value={lifeInsurance} onChange={(e) => setLifeInsurance(e.target.value)} placeholder="500000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Health Insurance</label>
                  <select value={healthInsurance} onChange={(e) => setHealthInsurance(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {["Employer plan", "ACA marketplace", "Spouse employer plan", "Medicare/Medicaid", "None", "HDHP with HSA"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Disability Insurance</label>
                  <select value={disabilityInsurance} onChange={(e) => setDisabilityInsurance(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {["None", "Short-term only", "Long-term only", "Both short and long-term"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Auto Insurance ($/yr)</label>
                  <input type="number" value={autoInsurance} onChange={(e) => setAutoInsurance(e.target.value)} placeholder="1500" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
              <div className="mt-3">
                <label className="text-xs text-gray-400 uppercase tracking-wide">Umbrella Liability Coverage ($)</label>
                <input type="number" value={umbrellaCoverage} onChange={(e) => setUmbrellaCoverage(e.target.value)} placeholder="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: ACCENT }}>
              {loading ? "Auditing..." : "Run Insurance Audit"}
            </button>
          </div>

          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-200 mb-4">Your Coverage Gap Analysis</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {output}
              </div>
            ) : (
              <div className="text-gray-500 text-sm space-y-3">
                <p>Your insurance audit will include:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Life insurance coverage adequacy (DIME formula)</li>
                  <li>Health insurance gap analysis</li>
                  <li>Disability insurance needs assessment</li>
                  <li>Homeowner/renter and auto insurance review</li>
                  <li>Umbrella liability coverage recommendations</li>
                  <li>Priority ranking of coverage gaps</li>
                  <li>Estimated premium costs for recommended coverage</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
