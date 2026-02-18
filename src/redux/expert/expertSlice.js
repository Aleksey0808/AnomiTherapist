import { createSlice } from "@reduxjs/toolkit";
import StarWhite from "../../../assets/icons/StarWhite";
import {
  getSchedule,
  getFutureConsultations,
  getCompletedConsultations,
  getCanceledConsultations,
  consultationCanceled,
  setDefaultSchedule,
  updateDefaultSchedule,
  consultationApprove,
  sendRate,
  sendComplain,
  getNotifications,
  consultationFail
} from './expertOperations';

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
  },
  loadOnPage: false,
  consultations: [],
  totalConsultations: null,
  isError: false,
  isLoading: false,
  consultationsCompleted: [],
  totalConsultationsCompleted: null,
  consultationsCanceled: [],
  totalConsultationsCanceled: null,
  futureConsultations: [],
  totalNotifications: null,
  notifications: [],
  pageNot: 1,
};

const handlePending = (state) => {
  state.isLoading = true;
};

const handleRejected = (state) => {
  state.isError = true;
  state.isLoading = false;
};

const handlePendingOnPage = (state) => {
  state.isLoading = true;
  state.loadOnPage = true;
};

// const handleFulfilledOnPage = (state, action) => {
//   state.consultations = action.payload.consultations;
//   state.totalConsultations = action.payload.total;
//   state.isLoading = false;
//   state.loadOnPage = false;
// };

const handleRejectedOnPage = (state, action) => {
  state.isError = action.payload;
  state.isLoading = false;
  state.loadOnPage = false;
};

const expertSlice = createSlice({
  name: "expert",
  initialState,
  reducers: {
    resetConsultations(state) {
      state.consultations = [];
    },
    resetCompletedConsultations(state) {
      state.consultationsCompleted = [];
    },
    resetCanceledConsultations(state) {
      state.consultationsCanceled = [];
    },
    resetNotifications(state) {
      state.pageNot = 1;
      state.notifications = [];
    },
    setPageNot(state, action) {
      state.pageNot = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFutureConsultations.pending, handlePendingOnPage)
      .addCase(getFutureConsultations.fulfilled, (state, action) => {
        if (action.payload && action.payload.consultations) {
          const newConsultations = action.payload.consultations.filter(newItem => 
            !state.consultations.some(existingItem => existingItem._id === newItem._id)
          );
          
          state.consultations = [...state.consultations, ...newConsultations];
          state.totalConsultations = action.payload.total;
        }
        state.isLoading = false;
        state.loadOnPage = false;
      })
      .addCase(getFutureConsultations.rejected, handleRejectedOnPage) 
      .addCase(getCompletedConsultations.pending, handlePendingOnPage)
      .addCase(getCompletedConsultations.fulfilled, (state, action) => {
        if (action.payload && action.payload.consultations) {
          state.consultationsCompleted = [
            ...state.consultationsCompleted, 
            ...action.payload.consultations,
          ];
          state.totalConsultationsCompleted = action.payload.total;
        }
        state.isLoading = false;
        state.loadOnPage = false;
      })
      .addCase(getCompletedConsultations.rejected, handleRejectedOnPage)

      .addCase(getCanceledConsultations.pending, handlePendingOnPage)
      .addCase(getCanceledConsultations.fulfilled, (state, action) => {
        if (action.payload && action.payload.consultations) {
          state.consultationsCanceled = [
            ...state.consultationsCanceled,  
            ...action.payload.consultations,
          ];
          state.totalConsultationsCanceled = action.payload.total;
        }
        state.isLoading = false;
        state.loadOnPage = false;
      })
      .addCase(getCanceledConsultations.rejected, handleRejectedOnPage)

      .addCase(consultationCanceled.pending, handlePending)
      .addCase(consultationCanceled.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(consultationCanceled.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
      })

      .addCase(setDefaultSchedule.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(setDefaultSchedule.rejected, handleRejected)
      .addCase(setDefaultSchedule.pending, handlePending)

      .addCase(updateDefaultSchedule.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(updateDefaultSchedule.rejected, handleRejected)
      .addCase(updateDefaultSchedule.pending, handlePending)

      .addCase(consultationApprove.pending, handlePending)
      .addCase(consultationApprove.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(consultationApprove.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
      })

      .addCase(sendRate.pending, handlePending)
      .addCase(sendRate.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(sendRate.rejected, handleRejected)

      .addCase(sendComplain.pending, handlePending)
      .addCase(sendComplain.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(sendComplain.rejected, handleRejected)

      .addCase(getNotifications.pending, handlePendingOnPage)
      .addCase(getNotifications.fulfilled, (state, action) => {
        if (action.payload && action.payload.notifications) {
          state.notifications.push(...action.payload.notifications);
          state.totalNotifications = action.payload.total;
        }
        state.isLoading = false;
        state.loadOnPage = false;
      })
      .addCase(getNotifications.rejected, handleRejectedOnPage)

      .addCase(consultationFail.pending, handlePending)
      .addCase(consultationFail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(consultationFail.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
      })
  }
});

export const {
  resetConsultations,
  resetCompletedConsultations,
  resetCanceledConsultations,
  resetNotifications,
  setPageNot
} = expertSlice.actions;

export default expertSlice.reducer;
