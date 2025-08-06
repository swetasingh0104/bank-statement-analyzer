import React from "react";
import BankStatementAnalyzer from "../components/BankStatementAnalyzer";
import CreditScoreTracker from "../components/CreditScoreTracker";

const Dashboard: React.FC = () => {
  return (
    <div>
      <BankStatementAnalyzer />
      <CreditScoreTracker />
    </div>
  );
};

export default Dashboard;
