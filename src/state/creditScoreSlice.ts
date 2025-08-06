import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

interface CreditScoreState {
  score: number;
}

const initialState: CreditScoreState = {
  score: 0,
};

const creditScoreSlice = createSlice({
  name: "creditScore",
  initialState,
  reducers: {
    setCreditScore: (state, action: PayloadAction<number>) => {
      state.score = action.payload;
    },
    // Add other actions as needed
  },
});

export const { setCreditScore } = creditScoreSlice.actions;
export default creditScoreSlice.reducer;
