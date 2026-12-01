export type TestPriority = "High" | "Medium" | "Low";

export type TestType =
  | "Functional"
  | "Negative"
  | "Boundary"
  | "Security"
  | "Validation";

export interface TestCase {
  testCaseId: string;
  scenario: string;
  preconditions: string;
  testSteps: string[];
  testData: string;
  expectedResult: string;
  priority: TestPriority;
  testType: TestType;
  status: "Draft" | "Approved";
}

export interface RequirementInput {
  userStory: string;
  testTypes: TestType[];
  testCaseCount: number;
}