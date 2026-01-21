import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types";

interface UsersState {
    selectedUser: User | null;
    selectedUsers: User[];
}

const initialState: UsersState = {
    selectedUser: null,
    selectedUsers: [],
};

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        selectUser(state, action: PayloadAction<User>) {
            state.selectedUser = action.payload;
        },

        toggleUserSelection(state, action: PayloadAction<User>) {
            const exists = state.selectedUsers.find(
                (u) => u.id === action.payload.id
            );

            if (exists) {
                state.selectedUsers = state.selectedUsers.filter(
                    (u) => u.id !== action.payload.id
                );
            } else {
                state.selectedUsers.push(action.payload);
            }
        },

        clearSelectedUsers(state) {
            state.selectedUsers = [];
        },
    },
});

export const {
    selectUser,
    toggleUserSelection,
    clearSelectedUsers,
} = usersSlice.actions;

export default usersSlice.reducer;
