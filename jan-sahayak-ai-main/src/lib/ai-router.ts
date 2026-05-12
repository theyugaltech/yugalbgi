export const DEPARTMENTS = [
  "Electricity Department",
  "Water Department",
  "Road & Transport",
  "Nagar Nigam",
  "Health Department",
  "Police Department",
  "Sanitation Department",
  "Education Department",
] as const;

export type Department = typeof DEPARTMENTS[number];

const KEYWORDS: Record<Department, string[]> = {
  "Electricity Department": ["electric", "power", "outage", "transformer", "voltage", "bijli", "blackout", "meter"],
  "Water Department": ["water", "leak", "supply", "pipeline", "tap", "jal", "sewage water", "contamin"],
  "Road & Transport": ["road", "pothole", "traffic", "highway", "footpath", "signal", "bus", "transport"],
  "Nagar Nigam": ["municipal", "stray", "park", "street light", "encroach", "license", "property tax"],
  "Health Department": ["hospital", "doctor", "medicine", "ambulance", "clinic", "vaccine", "fever", "covid"],
  "Police Department": ["theft", "crime", "harass", "fir", "police", "robbery", "assault", "missing"],
  "Sanitation Department": ["garbage", "trash", "drain", "toilet", "sewer", "swachh", "waste", "cleaning"],
  "Education Department": ["school", "teacher", "student", "exam", "scholarship", "college", "education"],
};

const URGENT_TERMS = ["urgent", "emergency", "fire", "danger", "blast", "accident", "injured", "death", "leak gas", "live wire"];
const NEGATIVE = ["bad", "worst", "angry", "frustrat", "useless", "ignore", "delay", "broken", "no response", "weeks", "months"];

export type AIAnalysis = {
  department: Department;
  confidence: number;
  keywords: string[];
  urgency: "Low" | "Medium" | "High" | "Critical";
  sentiment: "Positive" | "Neutral" | "Negative";
  eta: string;
  complaintId: string;
};

export function analyzeComplaint(text: string, emergency = false): AIAnalysis {
  const t = (text || "").toLowerCase();
  const scores = Object.entries(KEYWORDS).map(([dept, words]) => {
    const hits = words.filter((w) => t.includes(w));
    return { dept: dept as Department, hits, score: hits.length };
  });
  scores.sort((a, b) => b.score - a.score);
  const top = scores[0]?.score ? scores[0] : { dept: "Nagar Nigam" as Department, hits: [], score: 0 };
  const confidence = Math.min(98, 60 + top.score * 9 + (t.length > 80 ? 6 : 0));

  const urgentHit = URGENT_TERMS.some((w) => t.includes(w));
  const urgency: AIAnalysis["urgency"] = emergency || urgentHit ? "Critical" : top.score >= 3 ? "High" : top.score >= 1 ? "Medium" : "Low";
  const negCount = NEGATIVE.filter((w) => t.includes(w)).length;
  const sentiment: AIAnalysis["sentiment"] = negCount >= 2 ? "Negative" : negCount === 1 ? "Neutral" : "Neutral";
  const eta = urgency === "Critical" ? "12 hours" : urgency === "High" ? "48 hours" : urgency === "Medium" ? "5 days" : "10 days";
  const id = `JSA-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    department: top.dept,
    confidence,
    keywords: top.hits.slice(0, 6),
    urgency,
    sentiment,
    eta,
    complaintId: id,
  };
}

export function suggestCategory(text: string): string {
  const a = analyzeComplaint(text);
  return a.department;
}