import { useState } from "react";
import Header from "./components/Header";
import RequirementInput from "./components/RequirementInput";
import StatsCards from "./components/StatsCards";
import TestCaseTable from "./components/TestCaseTable";
import type { RequirementInput as Requirement, TestCase, TestType } from "./types/testCase";
import "./App.css";

const templates: Record<TestType, Omit<TestCase, "testCaseId" | "status">[]> = {
  Functional: [
    { scenario: "Verify the feature works with valid input", preconditions: "User is on the relevant feature screen", testSteps: ["Open the feature", "Enter valid data", "Submit the request"], testData: "Valid sample input", expectedResult: "The request is processed successfully", priority: "High", testType: "Functional" },
    { scenario: "Verify successful completion of the primary user flow", preconditions: "User has access to the application", testSteps: ["Navigate to the feature", "Complete the required fields", "Confirm the action"], testData: "Valid user data", expectedResult: "The expected success state is displayed", priority: "High", testType: "Functional" },
  ],
  Negative: [
    { scenario: "Verify behaviour when invalid data is submitted", preconditions: "User is on the feature screen", testSteps: ["Enter invalid data", "Submit the request"], testData: "Invalid input", expectedResult: "The request is rejected with a clear error message", priority: "High", testType: "Negative" },
    { scenario: "Verify behaviour when a mandatory value is omitted", preconditions: "The form is displayed", testSteps: ["Leave a mandatory field empty", "Submit the form"], testData: "Missing mandatory value", expectedResult: "Submission is blocked and validation is shown", priority: "Medium", testType: "Negative" },
  ],
  Boundary: [
    { scenario: "Verify minimum accepted input length", preconditions: "Input field is available", testSteps: ["Enter the minimum allowed number of characters", "Submit"], testData: "Minimum-length value", expectedResult: "The minimum valid value is accepted", priority: "Medium", testType: "Boundary" },
    { scenario: "Verify maximum accepted input length", preconditions: "Input field is available", testSteps: ["Enter the maximum allowed number of characters", "Submit"], testData: "Maximum-length value", expectedResult: "The maximum valid value is handled correctly", priority: "Medium", testType: "Boundary" },
  ],
  Security: [
    { scenario: "Verify input is safely handled against script injection", preconditions: "Input field is available", testSteps: ["Enter a harmless script-like test string", "Submit", "Inspect the displayed result"], testData: "<script>alert(1)</script>", expectedResult: "Input is safely handled and no script executes", priority: "High", testType: "Security" },
    { scenario: "Verify restricted content is not accessible without permission", preconditions: "User is not authorized for the restricted action", testSteps: ["Attempt to access the restricted action", "Observe the response"], testData: "Unauthorized user session", expectedResult: "Access is denied", priority: "High", testType: "Security" },
  ],
  Validation: [
    { scenario: "Verify field-level validation message", preconditions: "Form is displayed", testSteps: ["Enter an invalid value", "Move focus away from the field"], testData: "Malformed value", expectedResult: "A clear and relevant validation message is displayed", priority: "Medium", testType: "Validation" },
    { scenario: "Verify mandatory field validation", preconditions: "Form is displayed", testSteps: ["Keep the mandatory field empty", "Submit the form"], testData: "Empty value", expectedResult: "The mandatory field is highlighted with a validation message", priority: "High", testType: "Validation" },
  ],
};

function generateSampleTestCases(input: Requirement): TestCase[] {
  const selected = input.testTypes.flatMap((type) => templates[type]);
  return Array.from({ length: input.testCaseCount }, (_, index) => {
    const template = selected[index % selected.length];
    return {
      ...template,
      testCaseId: `TC-${String(index + 1).padStart(3, "0")}`,
      scenario: `${template.scenario} – ${input.userStory.trim().slice(0, 65)}`,
      status: "Draft",
    };
  });
}

function App() {
  const [userStory, setUserStory] = useState("");
  const [testTypes, setTestTypes] = useState<TestType[]>(["Functional", "Negative", "Validation"]);
  const [testCaseCount, setTestCaseCount] = useState(5);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [message, setMessage] = useState("");

  const handleGenerate = () => {
    const generated = generateSampleTestCases({ userStory, testTypes, testCaseCount });
    setTestCases(generated);
    setMessage("Sample test cases generated. AI integration is planned for a future phase.");
  };

  const handleApprove = (id: string) => {
    setTestCases((current) =>
      current.map((item) => item.testCaseId === id ? { ...item, status: "Approved" } : item)
    );
  };

  const handleExport = () => {
    const headers = ["ID", "Scenario", "Preconditions", "Steps", "Test Data", "Expected Result", "Priority", "Type", "Status"];
    const rows = testCases.map((item) => [
      item.testCaseId, item.scenario, item.preconditions, item.testSteps.join(" | "),
      item.testData, item.expectedResult, item.priority, item.testType, item.status,
    ]);
    const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const csv = [headers, ...rows].map((row) => row.map((value) => escapeCsv(String(value))).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "test-cases.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <section className="welcome-section">
          <span className="eyebrow">QA PRODUCTIVITY TOOL</span>
          <h1>Turn requirements into <span>test cases.</span></h1>
          <p>Create, review, and export structured test cases from your software requirements.</p>
        </section>
        <RequirementInput
          userStory={userStory}
          setUserStory={setUserStory}
          testTypes={testTypes}
          setTestTypes={setTestTypes}
          testCaseCount={testCaseCount}
          setTestCaseCount={setTestCaseCount}
          onGenerate={handleGenerate}
        />
        {message && <p className="message">{message}</p>}
        <StatsCards testCases={testCases} />
        <TestCaseTable testCases={testCases} onApprove={handleApprove} onExport={handleExport} />
      </main>
      <footer className="footer">TestGen AI · Phase 1 frontend prototype · Built with React and TypeScript</footer>
    </div>
  );
}

export default App;