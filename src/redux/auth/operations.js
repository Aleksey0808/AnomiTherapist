import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { showToast } from "../../helpers/toast/showToast";
import i18next from "i18next";
import * as Sentry from "@sentry/react-native";
import { STORAGE_CONSTANTS } from "../../constants/storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Config } from "../../config";
import { Platform } from "react-native";
import { Errors } from "../../helpers/errors";

axios.defaults.baseURL = Config.baseApiUrl;

const token = {
  set(token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  },
  unSet() {
    axios.defaults.headers.common.Authorization = "";
  },
};

export const logIn = createAsyncThunk(
  "auth/logIn",
  async (expert, thunkAPI) => {
    try {
      const response = await axios.post("/experts/login", expert);
      token.set(response.data.token);
      showToast(
        "ok",
        i18next.t("successful_login"),
        i18next.t("you_have_successfully_logged_into_your_account")
      );
      return response.data;
    } catch (e) {
      Errors(e.response.data.message)
      console.log("logIn", e.response.message);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const logOut = createAsyncThunk("auth/logOut", async (_, thunkAPI) => {
  try {
    const state = thunkAPI.getState();
    const persistToken = state.auth.persisted.token;

    if (persistToken === null) {
      return thunkAPI.rejectWithValue("persistedToken is null");
    }

    showToast(
      "ok",
      i18next.t("logout_message"),
      i18next.t("you_have_successfully_logged_out")
    );
    token.set(persistToken);

    await axios.post("/experts/logout");
    token.unSet();
  } catch (e) {
    console.log("logOut", e);
    Sentry.captureException(e);
    return thunkAPI.rejectWithValue(e.message);
  }
});

export const getCurrentExpert = createAsyncThunk(
  "auth/getExpert",
  async (_, thunkAPI) => {
    try {
      const state = thunkAPI.getState();
      const persistedToken = state.auth.persisted.token;

      if (persistedToken === null) {
        return thunkAPI.rejectWithValue("Unable to fetch user");
      }

      token.set(persistedToken);
      const response = await axios.get("/experts/current");
      return response.data;
    } catch (e) {
      console.log("getUser", e);
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const update = createAsyncThunk(
  "auth/update",
  async (updateUser, thunkAPI) => {
    try {
      const state = thunkAPI.getState();
      const persistToken = state.auth.persisted.token;

      if (persistToken === null) {
        return thunkAPI.rejectWithValue("persistToken is null");
      }

      token.set(persistToken);
      const response = await axios.patch("/users/update", updateUser);
      return response.data;
    } catch (e) {
      console.log("update", e);
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const resetPasswordVerifyCode = createAsyncThunk(
  "reset/verify",
  async (email, thunkAPI) => {
    try {
      const res = await axios.post("/experts/reset-password/verify-code", {
        email,
      });
      showToast(
        "ok",
        i18next.t("password_update"),
        i18next.t("confirmation_code_sent_to_your_mail")
      );
      return res.data;
    } catch (e) {
      Errors(e.response.data.message)
      console.log("resetPassword", e);
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const setNewPassword = createAsyncThunk(
  "reset/set-password",
  async (newPassword, thunkAPI) => {
    try {
      const res = await axios.post(
        "/experts/reset-password/set-password",
        newPassword
      );
      showToast(
        "ok",
        i18next.t("password_update"),
        i18next.t("new_password_has_been_set")
      );
      return res.data;
    } catch (e) {
      console.log("errrrr", e.response);
      
      Errors(e.response.data.message)
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e.message);
    }
  }
);

export const sendFirebaseToken = createAsyncThunk(
  "experts/fcmToken",
  async (fcmToken, thunkAPI) => {
    try {
      const response = await axios.patch("/experts/fcm-token", {
        fcmToken,
        platform: Platform.OS,
      });
      await AsyncStorage.setItem(STORAGE_CONSTANTS.firebaseToken, "true");
      return response.data;
    } catch (e) {
      console.log("sendFirebaseToken", e.response.data.message);
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e);
    }
  }
);

export const uploadExpertImage = createAsyncThunk(
  "expert/image",
  async (formData, thunkAPI) => {
    try {
      const response = await axios.post("/experts/avatar", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (e) {
      Errors(e.response.data.message);
      //console.log(JSON.stringify(e));
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e);
    }
  }
);

export const updatePassword = createAsyncThunk(
"expert/updatePassword",
  async ( changePassword, thunkAPI ) => {
    const { oldPassword, newPassword } = changePassword;
    try {
      const res = await axios.patch("/experts/update-password", {
        oldPassword,
        newPassword,
      });
      // showToast(
      //   "ok",
      //   i18next.t("password_update"),
      //   i18next.t("new_password_has_been_set")
      // );
      // console.log("pasw", res.data);
      return res.data;
    } catch (e) {
      // console.log("update-pasword", e.response.message);
      Errors(e.response.data.message);
      //console.log(JSON.stringify(e));
      Sentry.captureException(e);
      return thunkAPI.rejectWithValue(e);
    }
  })
  
  export const deleteAccount = createAsyncThunk(
    "delete/account",
    async (values, thunkAPI) => {
      const { password, reason } = values;
      try {
          const res = await axios.delete("/experts/me", {
            params: { password, reason },
          } );
          console.log("res-delete", res.data);
          thunkAPI.dispatch(logOut());
          return res.data;
      } catch (e) {
        Errors(e.response.data.message);
        //console.log(JSON.stringify(e));
        Sentry.captureException(e);
        return thunkAPI.rejectWithValue(e);
      }
    }
  );
