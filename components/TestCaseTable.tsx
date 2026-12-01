import { Check, Download, FileSpreadsheet } from "lucide-react";
import type { TestCase } from "../types/testCase";

interface TestCaseTableProps {
  testCases: TestCase[];
  onApprove: (id: string) => void;
  onExport: () => void;
}

function TestCaseTable({ testCases, onApprove, onExport }: TestCaseTableProps) {
  return (
    <section className="table-card">
      <div className="table-heading">
        <div>
          <h2>Generated test cases</h2>
          <p>Review scenarios and approve the test cases you want to keep.</p>
        </div>
        <button className="export-button" onClick={onExport} disabled={testCases.length === 0}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      {testCases.length === 0 ? (
        <div className="empty-state">
          <FileSpreadsheet size={36} />
          <h3>No test cases yet</h3>
          <p>Enter a requirement above and select Generate test cases to get started.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Scenario</th><th>Type</th><th>Priority</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {testCases.map((item) => (
                <tr key={item.testCaseId}>
                  <td>{item.testCaseId}</td>
                  <td className="scenario-cell">
                    <strong>{item.scenario}</strong>
                    <small>{item.expectedResult}</small>
                  </td>
                  <td><span className="type-pill">{item.testType}</span></td>
                  <td><span className={`priority ${item.priority.toLowerCase()}`}>{item.priority}</span></td>
                  <td><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></td>
                  <td>
                    <button
                      className="approve-button"
                      onClick={() => onApprove(item.testCaseId)}
                      disabled={item.status === "Approved"}
                      aria-label={`Approve ${item.testCaseId}`}
                    >
                      <Check size={15} /> {item.status === "Approved" ? "Approved" : "Approve"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TestCaseTable;