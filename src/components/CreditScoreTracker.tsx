import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../state/rootReducer";
import { setCreditScore } from "../state/creditScoreSlice";

const CreditScoreTracker: React.FC = () => {
  const dispatch = useDispatch();
  const creditScore = useSelector(
    (state: RootState) => state.creditScore.score
  );
  const calculateNewCreditScore = (
    currentScore: number,
    additionalFactors: number
  ): number => {
    // Implement your credit score calculation logic here
    // For example, a simple formula might be:
    const newScore = currentScore + additionalFactors;

    // Ensure the new score is within a certain range (e.g., 300 to 850)
    return Math.max(300, Math.min(newScore, 850));
  };

  // Example usage:
  const currentCreditScore = useSelector((state: RootState) =>
    state.bankStatement.transactions
      .map((t) => t.amount)
      .reduce((a, b) => a + b, 0)
  );
  const additionalFactors = 20;

  const handleSetCreditScore = () => {
    // Implement logic to set credit score in Redux state

    const newCreditScore = calculateNewCreditScore(
      currentCreditScore,
      additionalFactors
    );

    dispatch(setCreditScore(newCreditScore));
  };

  return (
    <div>
      <h2>Credit Score Tracker</h2>
      <p>Credit Score: {creditScore}</p>
      {/* Implement UI and functionality */}
      <button onClick={handleSetCreditScore}>Set Credit Score</button>
    </div>
  );
};

export default CreditScoreTracker;
