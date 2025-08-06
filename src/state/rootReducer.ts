import { combineReducers } from "@reduxjs/toolkit";
import bankStatementReducer from "./bankStatementSlice";
import creditScoreReducer from "./creditScoreSlice";

const rootReducer = combineReducers({
  bankStatement: bankStatementReducer,
  creditScore: creditScoreReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
