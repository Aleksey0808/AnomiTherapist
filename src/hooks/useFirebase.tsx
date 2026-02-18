import messaging from "@react-native-firebase/messaging";
import { PermissionsAndroid, Platform } from "react-native";
import { sendFirebaseToken } from "../redux/auth/operations";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../redux/store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_CONSTANTS } from "../constants/storage";

export const useFirebase = () => {
  const dispatch = useDispatch<AppDispatch>();

  const getFirebaseToken = async () => {
    await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    console.log("FCM TOKEN:", token);
    //TODO send token to server
    dispatch(sendFirebaseToken(token));
  };

  const requestUserPermission = async () => {
    if (Platform.OS === "ios") {
      const authorizationStatus = await messaging().requestPermission();
      console.log("authorizationStatus", authorizationStatus);
      if (authorizationStatus) {
        console.log("Permission status:", authorizationStatus);
        getFirebaseToken();
      }
    } else {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      );
      if (granted) {
        getFirebaseToken();
      } else {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );

        if (result === PermissionsAndroid.RESULTS.GRANTED) {
          getFirebaseToken();
        } else {
          console.log("Доступ до камери відхилено");
        }
      }
    }
  };
  const requestUserPermissionAndGetFirebaseToken = async () => {
    const fcmTokenAlreadySet = await AsyncStorage.getItem(
      STORAGE_CONSTANTS.firebaseToken
    );
    if (!fcmTokenAlreadySet) {
      requestUserPermission();
    }
  };
  return { requestUserPermissionAndGetFirebaseToken };
};
