export type ComplaintStatus = "Submitted" | "Under Review" | "Forwarded" | "In Progress" | "Escalated" | "Resolved";

export type Complaint = {
  id: string;
  citizen: string;
  title: string;
  category: string;
  city: string;
  state: string;
  date: string;
  status: ComplaintStatus;
  priority: "Low" | "Medium" | "High" | "Critical";
  officer: string;
  department: string;
};

export const SAMPLE_COMPLAINTS: Complaint[] = [
  { id: "JSA-2025-001234", citizen: "Aarav Sharma", title: "Frequent power cuts in Sector 21", category: "Electricity", city: "Noida", state: "Uttar Pradesh", date: "2025-05-09", status: "In Progress", priority: "High", officer: "Eng. R. Verma", department: "Electricity Department" },
  { id: "JSA-2025-001235", citizen: "Priya Iyer", title: "Pothole near bus stop causing accidents", category: "Roads", city: "Bengaluru", state: "Karnataka", date: "2025-05-10", status: "Forwarded", priority: "Critical", officer: "PWD Officer A. Naik", department: "Road & Transport" },
  { id: "JSA-2025-001236", citizen: "Mohammed Khan", title: "Garbage not collected for 5 days", category: "Sanitation", city: "Hyderabad", state: "Telangana", date: "2025-05-08", status: "Resolved", priority: "Medium", officer: "Sanitation In-charge", department: "Sanitation Department" },
  { id: "JSA-2025-001237", citizen: "Anita Das", title: "Contaminated water supply in colony", category: "Water", city: "Kolkata", state: "West Bengal", date: "2025-05-11", status: "Under Review", priority: "Critical", officer: "Jal Board Officer", department: "Water Department" },
  { id: "JSA-2025-001238", citizen: "Rohan Patel", title: "Streetlight broken on main road", category: "Municipal", city: "Ahmedabad", state: "Gujarat", date: "2025-05-07", status: "In Progress", priority: "Low", officer: "Ward Officer", department: "Nagar Nigam" },
  { id: "JSA-2025-001239", citizen: "Sunita Rao", title: "Hospital out of essential medicines", category: "Health", city: "Mumbai", state: "Maharashtra", date: "2025-05-06", status: "Escalated", priority: "High", officer: "CMO Office", department: "Health Department" },
  { id: "JSA-2025-001240", citizen: "Vikram Singh", title: "Open drain near school", category: "Sanitation", city: "Jaipur", state: "Rajasthan", date: "2025-05-11", status: "Submitted", priority: "Medium", officer: "Pending", department: "Sanitation Department" },
  { id: "JSA-2025-001241", citizen: "Nisha Gupta", title: "Teacher absent for 2 weeks", category: "Education", city: "Lucknow", state: "Uttar Pradesh", date: "2025-05-05", status: "Resolved", priority: "Medium", officer: "Block Edu Officer", department: "Education Department" },
];

export const STATE_LIST = [
  "Andhra Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal",
];

export const COMPLAINT_TIMELINE = [
  { status: "Submitted", time: "May 9, 09:12 AM", note: "Complaint received via citizen portal." },
  { status: "Under Review", time: "May 9, 09:13 AM", note: "AI categorized as Electricity · Confidence 94%." },
  { status: "Forwarded", time: "May 9, 10:01 AM", note: "Routed to Electricity Department, Sector 21 sub-division." },
  { status: "In Progress", time: "May 9, 02:45 PM", note: "Officer R. Verma assigned. Site visit scheduled." },
];

export const STATUSES: ComplaintStatus[] = ["Submitted","Under Review","Forwarded","In Progress","Escalated","Resolved"];