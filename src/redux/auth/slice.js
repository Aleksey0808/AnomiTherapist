import { createSlice } from "@reduxjs/toolkit";
import {
  logIn,
  // registerGoogle,
  logOut,
  update,
  getCurrentExpert,
  resetPasswordVerifyCode,
  setNewPassword,
  sendFirebaseToken,
  updatePassword
} from "./operations";

const initialState = {
  expert: {
    _id: null,
    email: null,
    country: null,
    avatar: null,
    category: [],
    specialization: [],
    rate: null,
    experience: null,
    amountVisits: null,
    price: null,
    description: null,
    status: null,
    firstName: null,
    lastName: null,
    gender: null,
    phone: null,
    genderFriendly: null,
    defaultSchedule: {},
  },
  persisted: { token: null, isLogin: false },
  isError: false,
  isLoading: false,
};

const handlePending = (state) => {
  state.isLoading = true;
  state.isError = false;
};

const handleFulfilledAuth = (state, action) => {
  state.expert = action.payload.expert;
  state.persisted.token = action.payload.token;
  state.isLoading = false;
};

const handleRejected = (state, action) => {
  state.isError = true;
  state.isLoading = false;
};

const resetUser = (state) => {
  state.expert = null;
  state.persisted.token = null;
  state.persisted.isLogin = false;
  state.isLoading = false;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: (builder) => {
    builder
      // .addCase(registerGoogle.pending, handlePending)
      // .addCase(registerGoogle.fulfilled, (state, action) => {
      //   handleFulfilledAuth(state, action);
      //   state.persisted.isLogin = true;
      // })
      // .addCase(registerGoogle.rejected, (state, action) => {
      //   handleRejected(state, action);
      //   state.persisted.isLogin = false;
      // })
      .addCase(logIn.pending, handlePending)
      .addCase(logIn.fulfilled, (state, action) => {
        handleFulfilledAuth(state, action);
        state.persisted.isLogin = true;
      })
      .addCase(logIn.rejected, handleRejected)
      .addCase(logOut.pending, handlePending)
      .addCase(logOut.fulfilled, resetUser)
      .addCase(logOut.rejected, (state, action) => {
        handleRejected(state, action);
        state.persisted.isLogin = false;
      })
      .addCase(update.pending, handlePending)
      .addCase(update.fulfilled, (state) => {
        state.expert = action.payload.expert;
        state.isLoading = false;
      })
      .addCase(update.rejected, handleRejected)
      .addCase(getCurrentExpert.pending, handlePending)
      .addCase(getCurrentExpert.fulfilled, (state, action) => {
        state.expert = action.payload.expert;
        state.persisted.isLogin = true;
        state.isLoading = false;
      })
      .addCase(getCurrentExpert.rejected, (state, action) => {
        state.persisted.isLogin = false;
        state.isError = action.payload;
        state.isLoading = false;
      })
      .addCase(resetPasswordVerifyCode.pending, handlePending)
      .addCase(resetPasswordVerifyCode.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(resetPasswordVerifyCode.rejected, handleRejected)
      .addCase(setNewPassword.pending, handlePending)
      .addCase(setNewPassword.fulfilled, (state, action) => {
        handleFulfilledAuth(state, action);
        state.persisted.isLogin = true;
      })
      .addCase(setNewPassword.rejected, handleRejected)
      .addCase(sendFirebaseToken.pending, () => {})
      .addCase(sendFirebaseToken.fulfilled, () => {})
      .addCase(sendFirebaseToken.rejected, () => {})
      .addCase(updatePassword.pending, handlePending)
      .addCase(updatePassword.fulfilled, handleFulfilledAuth)
      .addCase(updatePassword.rejected, handleRejected)
  },
});

export default authSlice.reducer;
