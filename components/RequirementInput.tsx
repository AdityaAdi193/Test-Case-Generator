import { FileText, Sparkles } from "lucide-react";
import type { TestType } from "../types/testCase";

interface RequirementInputProps {
  userStory: string;
  setUserStory: (value: string) => void;
  testTypes: TestType[];
  setTestTypes: (value: TestType[]) => void;
  testCaseCount: number;
  setTestCaseCount: (value: number) => void;
  onGenerate: () => void;
}

function RequirementInput({
  userStory,
  setUserStory,
  testTypes,
  setTestTypes,
  testCaseCount,
  setTestCaseCount,
  onGenerate,
}: RequirementInputProps) {
  const availableTestTypes: TestType[] = [
    "Functional", "Negative", "Boundary", "Security", "Validation",
  ];

  const handleTestTypeChange = (type: TestType) => {
    setTestTypes(
      testTypes.includes(type)
        ? testTypes.filter((item) => item !== type)
        : [...testTypes, type]
    );
  };

  return (
    <section className="input-card">
      <div className="section-heading">
        <FileText size={22} />
        <h2>Enter your requirement</h2>
      </div>
      <p className="input-description">
        Describe an application feature or user story to prepare a set of QA test cases.
      </p>

      <label htmlFor="userStory">User story / requirement</label>
      <textarea
        id="userStory"
        placeholder="Example: As a user, I want to log in using my email and password so that I can access my account."
        value={userStory}
        onChange={(event) => setUserStory(event.target.value)}
        rows={5}
      />

      <div className="test-type-section">
        <h3>Select test types</h3>
        <div className="test-type-options">
          {availableTestTypes.map((type) => (
            <label key={type} className="test-type-option">
              <input
                type="checkbox"
                checked={testTypes.includes(type)}
                onChange={() => handleTestTypeChange(type)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="count-section">
        <label htmlFor="testCaseCount">Number of test cases</label>
        <select
          id="testCaseCount"
          value={testCaseCount}
          onChange={(event) => setTestCaseCount(Number(event.target.value))}
        >
          {[5, 10, 15, 20].map((count) => (
            <option key={count} value={count}>{count} test cases</option>
          ))}
        </select>
      </div>

      <button
        className="generate-button"
        onClick={onGenerate}
        disabled={!userStory.trim() || testTypes.length === 0}
      >
        <Sparkles size={18} />
        Generate test cases
      </button>
    </section>
  );
}

export default RequirementInput;