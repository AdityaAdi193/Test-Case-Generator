import { AlertCircle, CheckCircle, Clock, FileText } from "lucide-react";
import type { TestCase } from "../types/testCase";

interface StatsCardsProps {
  testCases: TestCase[];
}

function StatsCards({ testCases }: StatsCardsProps) {
  const stats = [
    { label: "Total test cases", value: testCases.length, icon: FileText },
    { label: "High priority", value: testCases.filter((item) => item.priority === "High").length, icon: AlertCircle },
    { label: "Approved", value: testCases.filter((item) => item.status === "Approved").length, icon: CheckCircle },
    { label: "Draft", value: testCases.filter((item) => item.status === "Draft").length, icon: Clock },
  ];

  return (
    <section className="stats-grid" aria-label="Test case statistics">
      {stats.map(({ label, value, icon: Icon }) => (
        <article className="stat-card" key={label}>
          <div className="stat-icon"><Icon size={20} /></div>
          <div><strong>{value}</strong><span>{label}</span></div>
        </article>
      ))}
    </section>
  );
}

export default StatsCards;