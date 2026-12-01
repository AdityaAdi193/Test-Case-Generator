import { Bot } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon"><Bot size={25} /></div>
        <div>
          <h2>TestGen AI</h2>
          <span>Smart QA Assistant</span>
        </div>
      </div>
      <div className="header-right">
        <span className="ai-status"><span className="status-dot" /> Prototype</span>
        <div className="profile">QA</div>
      </div>
    </header>
  );
}

export default Header;