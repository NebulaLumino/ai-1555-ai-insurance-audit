import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });
    const { age, income, dependents, assets, debt, homeowner, lifeInsurance, healthInsurance, disabilityInsurance, autoInsurance, umbrellaCoverage } = await req.json();

    const prompt = `You are an expert insurance broker and personal risk management advisor. Generate a comprehensive insurance coverage gap analysis in markdown based on the following profile:

- Age: ${age || "N/A"}
- Annual Income: ${income ? "$" + Number(income).toLocaleString() : "N/A"}
- Number of Dependents: ${dependents || "N/A"}
- Total Assets: ${assets ? "$" + Number(assets).toLocaleString() : "N/A"}
- Total Debt: ${debt ? "$" + Number(debt).toLocaleString() : "N/A"}
- Homeowner/Renter: ${homeowner || "N/A"}
- Current Life Insurance: ${lifeInsurance ? "$" + Number(lifeInsurance).toLocaleString() : "N/A"}
- Health Insurance Type: ${healthInsurance || "N/A"}
- Disability Insurance: ${disabilityInsurance || "N/A"}
- Auto Insurance (annual): ${autoInsurance ? "$" + Number(autoInsurance).toLocaleString() : "N/A"}
- Umbrella Liability Coverage: ${umbrellaCoverage ? "$" + Number(umbrellaCoverage).toLocaleString() : "N/A"}

Generate a comprehensive gap analysis including:
1. **Life Insurance Adequacy (DIME Formula)** — Calculate the ideal life insurance coverage: Debt + Income replacement (10 years) + Mortgage + Education = Total needed. Compare to current coverage.
2. **Health Insurance Gap Analysis** — Assess the HDHP deductible, out-of-pocket max, and whether an HSA is being maximized
3. **Disability Insurance Assessment** — Calculate income replacement need (typically 60-70% of income), identify current coverage gaps, explain short-term vs. long-term disability importance
4. **Auto & Property Insurance Review** — Assess liability coverage limits (100/300/100 minimum recommended), umbrella policy need based on assets
5. **Umbrella Policy Recommendation** — Calculate recommended umbrella coverage based on assets and liability exposure. Explain why umbrella coverage is critical above $500K net worth
6. **Priority Gap Ranking** — Rank coverage gaps by urgency and financial impact (1=critical, 5=optional)
7. **Estimated Premium Costs** — Provide rough annual premium ranges for recommended additional coverage
8. **Action Plan** — Numbered priority steps to close the most critical gaps

Format as clean markdown with tables, bold text, and clear action items.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const output = completion.choices[0].message.content;
    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
