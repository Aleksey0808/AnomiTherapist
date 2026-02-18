import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { showToast } from "../../helpers/toast/showToast";
import i18next from "i18next";
import { Errors } from "../../helpers/errors";

export const getSchedule = createAsyncThunk(
  "expert/getSchedule",
  async (page, thunkAPI) => {
    // console.log("reduxPage", page);
    try {
      const state = thunkAPI.getState();
      const persistToken = state.auth.persisted.token;

      const response = await axios.get(`/experts/schedule/`, {
        headers: {
          persistToken,
        },
        params: {
          page,
          limit: 5,
        },
      });
      return response.data;
    } catch (e) {
      console.log(e.response.status);
      // e.response.status === 404
      // ? showToast('err',
      //   i18next.t('sorry'),
      //   i18next.t('select_another_specialist'))
      //   : showToast('err',
      //     i18next.t('common_error'),
      //     i18next.t('try_again_later'))
      return thunkAPI.rejectWithValue();
    }
  }
);

export const getFutureConsultations = createAsyncThunk(
  "expert/getFutureConsultations",
  async (res, thunkAPI) => {
    const { page, } = res;
    // console.log("page", page, "pending", pending)
    try {
      const state = thunkAPI.getState();
      const response = await axios.get("/experts/consultations/future", {
        params: {
          page,
          limit: 10,
        },
      });
      // console.log('response.data', response.data)
      return response.data;
    } catch (e) {
      console.log("getFutureConsultations", e);
      return thunkAPI.rejectWithValue();
    }
  }
);

export const getCompletedConsultations = createAsyncThunk(
  "expert/getCompletedConsultations",
  async (res, thunkAPI) => {
    const { page, pending } = res;
    // console.log("page", page, "pending", pending)
    try {
      const state = thunkAPI.getState();
      const persistToken = state.auth.persisted.token;
      const response = await axios.get("/experts/consultations/completed", {
        headers: {
          persistToken,
        },
        params: {
          page,
          limit: 10,
          pending,
        },
      });
      // console.log("resp", response);
      return response.data;
    } catch (e) {
      console.log("getCompletedConsultations", e);
      return thunkAPI.rejectWithValue();
    }
  }
);
export const getCanceledConsultations = createAsyncThunk(
  "expert/getCanceledConsultations",
  async (page, thunkAPI) => {
    // console.log("page", page)
    try {
      const response = await axios.get("/experts/consultations/canceled", {
        params: {
          page,
          limit: 10,
        },
      });
      // console.log("resp", response);
      return response.data;
    } catch (e) {
      console.log("getCanceledConsultations", e);
      return thunkAPI.rejectWithValue();
    }
  }
);

export const consultationCanceled = createAsyncThunk(
  "expert/consultationCancel",
  async (consultation, thunkAPI) => {
    const { _id } = consultation.consultation;
    const { reason, value } = consultation;

    try {
      const response = await axios.patch(
        `/experts/consultations/cancel/${_id}`,
        {
          reason: value || reason,
        }
      );
      return response.data;
    } catch (e) {
      console.log({
        status: e.response.status,
        message: e.response.data.message,
      });
      return thunkAPI.rejectWithValue();
    }
  }
);

export const setDefaultSchedule = createAsyncThunk(
  "expert/setDafaultSchedule",
  async (schedule, thunkAPI) => {
    try {
      const response = await axios.post("/experts/default-schedule", {
        schedule,
      });
      // console.log('DefaultSchedule', response.data)
      //showToast("ok", i18next.t("ok"), i18next.t("schedule_successfully"));
      return response.data;
    } catch (e) {
     Errors(e.response.data.message)
      // console.log("ERROR-DEF", e.response.data.message);
      return thunkAPI.rejectWithValue();
    }
  }
);

export const updateDefaultSchedule = createAsyncThunk(
  "expert/updateDafaultSchedule",
  async (schedule, thunkAPI) => {
    try {
      const response = await axios.put("/experts/default-schedule", {
        schedule,
      });
      // console.log('updateDefaultSchedule', response.data)
      //showToast("ok", i18next.t("ok"), i18next.t("schedule_update"));
      return response.data;
    } catch (e) {
      Errors(e.response.data.message)
      // console.log("ERROR-UPDATE", e.response.data.message);
      return thunkAPI.rejectWithValue();
    }
  }
);

export const consultationApprove = createAsyncThunk(
  "expert/consultationApprove",
  async (consultation, thunkAPI) => {
    const { _id } = consultation;
    const { reason, value } = consultation;
    try {
      const response = await axios.patch(
        `/experts/consultations/approve/${_id}`,
        {
          value: value || reason,
        }
      );
      return response.data;
    } catch (e) {
      console.log({
        status: e.response.status,
        message: e.response.data.message,
      });
      return thunkAPI.rejectWithValue();
    }
  }
);

export const sendRate = createAsyncThunk(
  "expert/SendRating",
  async (rate, thunkAPI) => {
    const { starRating, consultationId } = rate;
    try {
      const response = await axios.post(
        `/experts/consultations/rate/${consultationId}`,
        {
          rating: starRating,
        }
      );
      // i18next.t('rating_was_send')
      // console.log("resp", response.data);
      return response.data;
    } catch (e) {
      i18next.t("sorry");
      e.response.status === 401
        ? showToast("err", i18next.t("sorry"), i18next.t("try_again_later"))
        : showToast("err", i18next.t("sorry"), i18next.t("technical_error"));
      console.log({
        status: e.response.status,
        message: e.response.data.message,
      });
      return thunkAPI.rejectWithValue();
    }
  }
);

export const sendComplain = createAsyncThunk(
  "expert/SendComplain",
  async (complain, thunkAPI) => {
    const { consultationId, reason, value } = complain;
    try {
      const response = await axios.post(
        `/experts/consultations/complain/${consultationId}`,
        {
          text: value || reason,
        }
      );
      i18next.t("complain_was_send");
      // console.log("resp", response.data);
      return response.data;
    } catch (e) {
      i18next.t("sorry");
      e.response.status === 401
        ? showToast("err", i18next.t("sorry"), i18next.t("try_again_later"))
        : showToast("err", i18next.t("sorry"), i18next.t("technical_error"));
      console.log({
        status: e.response.status,
        message: e.response.data.message,
      });
      return thunkAPI.rejectWithValue();
    }
  }
);

export const getNotifications = createAsyncThunk(
  "expert/getNotification",
  async (page, thunkAPI) => {
    try {
      const response = await axios.get("/experts/notifications/", {
        params: { page, limit: 5 },
      });
      return response.data;
    } catch (e) {
      console.log("getNotification", e);
      return thunkAPI.rejectWithValue(e);
    }
  }
);

export const getNotificationsRead = createAsyncThunk(
  "expert/getNotificationRead",
  async (_, thunkAPI) => {
    try {
      const response = await axios.patch("/experts/notifications/read");
      return response.data;
    } catch (e) {
      console.log("patchNotificationRead", e);

      return thunkAPI.rejectWithValue(e);
    }
  }
);

export const editProfile = createAsyncThunk(
  "expert/editProfile",
  async (edit, thunkAPI) => {
    const { firstName, lastName, phone, country, email, gender } = edit;
    try {
      const response = await axios.patch(`/experts/edit`, {
        firstName,
        lastName,
        country,
        email,
        phone,
        gender,
      });
      return response.data;
    } catch (e) {
      console.log(e.response.data);
      // const knownError = e as { message: string; status: number };
      // console.log({
      //   status: knownError.status,
      //   message: knownError.message,
      // });
      return thunkAPI.rejectWithValue(e);
    }
  }
);

export const consultationFail = createAsyncThunk(
  "expert/consultationFail",
  async (_id, thunkAPI) => {
    try {
      const response = await axios.patch(
        `/experts/consultations/fail/${_id}`);
      return response.data;
    } catch (e) {
      console.log({
        status: e.response.status,
        message: e.response.data.message,
      });
      return thunkAPI.rejectWithValue();
    }
  }
);
