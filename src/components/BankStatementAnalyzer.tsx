import React from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "../state/bankStatementSlice";
import { useSelector } from "react-redux";
import { RootState } from "../state/rootReducer";

const BankStatementAnalyzer: React.FC = () => {
  const dispatch = useDispatch();

  const handleAddTransaction = () => {
    // Implement logic to add transaction to Redux state
    const transaction = {
      date: "2024-02-05",
      description: "Example Transaction",
      amount: 100.0,
      category: "General",
    };
    dispatch(addTransaction(transaction));
  };

  const allTransactions = useSelector(
    (state: RootState) => state.bankStatement.transactions
  );

  return (
    <div>
      <h2>Bank Statement Analyzer</h2>
      {/* Implement UI and functionality */}
      <button onClick={handleAddTransaction}>Add Transaction</button>
      <h3>Transactions</h3>
      <ul>
        {allTransactions.map((transaction, index) => (
          <li key={index}>
            {transaction.date} - {transaction.description} -{" "}
            {transaction.amount} - {transaction.category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BankStatementAnalyzer;
