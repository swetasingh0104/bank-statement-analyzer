import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface BankStatementState {
  transactions: Transaction[];
}

interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
}

const initialState: BankStatementState = {
  transactions: [],
};

const bankStatementSlice = createSlice({
  name: "bankStatement",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.push(action.payload);
    },
  },
  //   extraReducers: (builder) => {
  //     builder.addCase(fetchBankStatement.fulfilled, (state, action) => {
  //       state.transactions = action.payload;
  //     });
  //   },
});

export const { addTransaction } = bankStatementSlice.actions;
export default bankStatementSlice.reducer;
