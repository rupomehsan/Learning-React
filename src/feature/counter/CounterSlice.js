import { createSlice } from "@reduxjs/toolkit";

const initialState =[
    { id: 1, count: 0 },
    { id: 2, count: 0 }
];

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state, action) => {
            const item = state.find(item => item.id === action.payload);
            if (item) {
                item.count += 1;
            }
        },
        decrement: (state, action) => {
            const item = state.find(item => item.id === action.payload);
            if (item) {
                item.count -= 1;
            }
        }
    }
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;

