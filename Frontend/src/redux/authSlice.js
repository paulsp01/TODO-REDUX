import { createSlice } from "@reduxjs/toolkit";



const initialState={
    user: null,
    users: [],
    loading: false,
    error: null,
    isAuthenticated: false,
     authChecking: true
}

const authSlice=createSlice({
    name:"auth",
    initialState,

    reducers:{
        createUser:(state,action)=>{
            state.user=action.payload
        },
        loginUser:(state,action)=>{
              state.user=action.payload
              state.isAuthenticated=true
               state.authChecking = false;
        },
        setAuthenticated: (state, action) => {
  state.user = action.payload;
  state.isAuthenticated = true;
  state.authChecking = false;
},

authCheckComplete: (state) => {
  state.user = null;
  state.isAuthenticated = false;
  state.authChecking = false;
},
          logoutUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        },
         setUsers: (state, action) => {
            state.users = action.payload;
        },
        removeUser: (state, action) => {
    state.users = state.users.filter(
        (user) => user._id !== action.payload
    );
},
         setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
        },
         clearError: (state) => {
            state.error = null;
        },
    }
})

export const {createUser,loginUser,logoutUser,setUsers,setLoading,setError,clearError,removeUser,setAuthenticated,authCheckComplete} = authSlice.actions;

export default authSlice.reducer;
