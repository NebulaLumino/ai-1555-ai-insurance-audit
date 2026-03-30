"use client";
import { useState } from "react";

const POLICY_TYPES = ["Health Insurance", "Life Insurance", "Auto Insurance", "Homeowners / Renters", "Disability Insurance", "Umbrella Liability", "Business Insurance", "Long-Term Care"];

export default function InsuranceAuditPage() {
  const [policyTypes, setPolicyTypes] = useState<string[]>(["Health Insurance"]);
  const [coverageLimits, setCoverageLimits] = useState("");
  const [deductibles, setDeductibles] = useState("");
  const [premiumsPaid, setPremiumsPaid] = useState("");
  const [annualIncome, setAnnualIncome] = useState("");
  const [totalAssets, setTotalAssets] = useState("");
  const [dependents, setDependents] = useState("0");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const togglePolicy = (p: string) => {
    setPolicyTypes(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ policyTypes, coverageLimits, deductibles, premiumsPaid, annualIncome, totalAssets, dependents, notes }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating insurance audit."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(45deg, 70%, 55%)" }}>AI Insurance Audit Advisor</h1>
          <p className="text-gray-400">Audit your insurance coverage for gaps, overlaps, and cost savings</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Insurance Profile</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Policy Types</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {POLICY_TYPES.map(p => (
                      <button key={p} onClick={() => togglePolicy(p)}
                        className={`text-xs px-3 py-1 rounded-full border transition ${policyTypes.includes(p) ? "border-amber-500 bg-amber-500/20 text-amber-300" : "border-gray-600 text-gray-400 hover:border-gray-500"}`}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Premiums Paid ($)</label>
                  <input type="number" value={premiumsPaid} onChange={(e) => setPremiumsPaid(e.target.value)} placeholder="8000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Annual Income ($)</label>
                  <input type="number" value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)} placeholder="120000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Total Assets ($)</label>
                  <input type="number" value={totalAssets} onChange={(e) => setTotalAssets(e.target.value)} placeholder="450000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Number of Dependents</label>
                  <input type="number" value={dependents} onChange={(e) => setDependents(e.target.value)} placeholder="2" min="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Coverage Limits & Deductibles</label>
                  <textarea value={coverageLimits} onChange={(e) => setCoverageLimits(e.target.value)} rows={2} placeholder="Health: $1M max&#10;Life: $500K&#10;Auto: 100/300/100&#10;Deductible: $1000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm resize-none font-mono" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Notes</label>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Pre-existing conditions, high-value items, business vehicles, recent claims..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm resize-none mt-1" />
                </div>
              </div>
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(45deg, 70%, 55%)" }}>
              {loading ? "Auditing..." : "Generate Insurance Audit"}
            </button>
          </div>
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Insurance Audit</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your insurance audit will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
