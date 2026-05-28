import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        id : "",
        name: "",
        email: "",

    },
    reducers: {
        setUser(state, action) {
            state.id = action.payload.id;
            state.name = action.payload.name;
            state.email = action.payload.email;
        },
        clearUser(state) {
            state.name = "";
            state.email = "";
        }
    }
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;