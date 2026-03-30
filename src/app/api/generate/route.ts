import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { policyTypes, coverageLimits, deductibles, premiumsPaid, annualIncome, totalAssets, dependents, notes } = await req.json();

    const premiums = Number(premiumsPaid) || 0;
    const income = Number(annualIncome) || 0;
    const assets = Number(totalAssets) || 0;
    const dep = Number(dependents) || 0;
    const premiumToIncome = income > 0 ? (premiums / income) * 100 : 0;
    const umbrellaNeeded = assets > 500000 ? assets * 0.5 : assets > 250000 ? 250000 : 0;

    const prompt = `You are an expert insurance risk analyst. Generate a comprehensive insurance audit report.

**Insurance Profile:**
Policies: ${Array.isArray(policyTypes) ? policyTypes.join(", ") : policyTypes || "Not specified"}
${coverageLimits ? `Coverage Limits:\n${coverageLimits}` : ""}
${deductibles ? `Deductibles:\n${deductibles}` : ""}
${premiumsPaid ? `Total Annual Premiums: $${Number(premiumsPaid).toLocaleString()}` : "Premiums: Not specified"}
${annualIncome ? `Annual Income: $${Number(annualIncome).toLocaleString()}` : "Income: Not specified"}
${totalAssets ? `Total Assets: $${Number(totalAssets).toLocaleString()}` : "Assets: Not specified"}
Dependents: ${dependents || 0}
${notes ? `Notes: ${notes}` : ""}

**Key Calculations:**
Insurance as % of Income: ${premiumToIncome.toFixed(1)}% (typical range: 1-5%)
${assets > 0 ? `Umbrella Liability Recommended: $${umbrellaNeeded.toLocaleString(undefined, {maximumFractionDigits: 0})} minimum` : ""}

Generate a comprehensive insurance audit report in markdown:

## Insurance Audit Report

### 1. Coverage Overview
- Active policies summary
- Total annual premium breakdown
- Insurance as percentage of income assessment
- Overall coverage adequacy rating

### 2. Health Insurance Analysis
${policyTypes?.includes("Health Insurance") ? "- Coverage adequacy for your situation\n- Deductible vs. premium trade-off\n- HSA-eligible plan analysis" : "- No health insurance indicated\n- Action: Prioritize obtaining coverage"}

### 3. Life Insurance Needs Analysis
- ${dependents || 0} dependent(s): How much coverage is needed
- DIME method (Debt + Income + Mortgage + Education)
- Term vs. whole life analysis
- Coverage gap assessment

### 4. Auto Insurance Review
${policyTypes?.includes("Auto Insurance") ? "- Liability limits adequacy\n- Uninsured/underinsured motorist coverage\n- Gap insurance for leased vehicles" : "- Not indicated\n- Minimum recommended: 100/300/100"}

### 5. Homeowners / Renters
${policyTypes?.includes("Homeowners / Renters") ? "- Dwelling coverage adequacy\n- Personal liability limits\n- Replacement cost vs. market value" : "- Not indicated\n- Critical for property owners"}

### 6. Umbrella Liability Coverage
${assets > 250000 ? `With $${assets.toLocaleString()} in assets, you need umbrella coverage of at least $${umbrellaNeeded.toLocaleString()} minimum
- Protects assets above auto/home liability limits
- Cost: typically $150-300 per $1M coverage` : "Asset protection review needed"}

### 7. Disability Insurance
- Income replacement if unable to work
- Long-term vs. short-term disability
- Coverage gap for high earners

### 8. Cost Optimization
- Bundling opportunities (multi-policy discounts)
- Higher deductible / lower premium strategy
- Comparison shopping recommendations
- Coverage you may be paying for but don't need

### 9. Red Flags & Gaps
- Coverage gaps identified
- Overlapping coverage (paying twice)
- Underinsured situations
- Claims history review

### 10. Annual Review Checklist
- Policy review schedule
- Life event triggers for coverage review
- Documentation to maintain
- Agent meeting agenda

Format as clean markdown with bullet points and tables.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2800 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
