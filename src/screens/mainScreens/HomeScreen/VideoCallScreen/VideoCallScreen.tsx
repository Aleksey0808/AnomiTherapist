import React, { useState, useEffect } from "react";
import { Text, View, PermissionsAndroid, Platform } from "react-native";
import AgoraUIKit from "agora-rn-uikit";
import { Config } from "../../../../config";
import { ROUTES } from "../../../../navigation/routes";
import { StackNavigationProp, StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import BackgroundTimer from "@boterop/react-native-background-timer";
import { EndCallView } from "./EndCallView";
import * as Sentry from "@sentry/react-native";
import { FailConsultationModal } from "./FailConsultationModal";
import { AppDispatch } from "../../../../redux/store";
import { consultationFail } from "../../../../redux/expert/expertOperations";
import { useDispatch } from "react-redux";

type Props = StackScreenProps<RootStackParamList, ROUTES.VIDEO_CALL>;
type AgoraConnectionType = {
  appId: string;
  channel: string;
  token: string;
  uid: null;
};
export const VideoCallScreen = ({ route }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { callTokens, _id: channelName } = route?.params;
  const [videoCall, setVideoCall] = useState(false);
  const [timer, setTimer] = useState(0);
  const [remoteUserJoined, setRemoteUserJoined] = useState(false);
  const [showFailModal, setShowFailModal] = useState(false);

  const [connectionData, setConnectionData] =
    useState<AgoraConnectionType | null>(null);

  useEffect(() => {
    if (connectionData) setVideoCall(true);
  }, [connectionData]);

  useEffect(() => {
    if (Object.keys(route?.params.callTokens).length > 0) {
      setConnectionData({
        appId: Config.agoraAppId,
        channel: route?.params._id,
        token: route?.params.callTokens.expertToken,
        uid: null,
      });
    }
  }, [route?.params]);
  const failConsultation = () => {
    if (videoCall && remoteUserJoined) return;
    if (!remoteUserJoined) setShowFailModal(true);
  };
  const runTimer = () => {
    BackgroundTimer.runBackgroundTimer(() => {
      setTimer((prevState) => prevState + 1);
    }, 6000);
    BackgroundTimer.setTimeout(() => {
      failConsultation(); // Викликаємо функцію після 15 хв
    }, 900 * 1000);
  };
  useEffect(() => {
    runTimer();
  }, []);
  const rtcCallbacks = {
    EndCall: () => {
      setVideoCall(false);
      BackgroundTimer.stopBackgroundTimer();
    },
    UserJoined: () => {
      //remote user joined
      setRemoteUserJoined(true);
    },
    UserOffline: () => {
      //remote user left
      setRemoteUserJoined(false);
    },
  };
  const rtmCallbacks = {
    TokenExpired: () => {
      Sentry.setContext("video call user", {
        consultationId: route?.params._id,
      });
      Sentry.captureException("Token expired");
    },
  };
  const requestPermissions = async () => {
    if (Platform.OS === "android") {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);

        if (
          granted["android.permission.CAMERA"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted["android.permission.RECORD_AUDIO"] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log("Доступ до камери і мікрофона надано");
          setVideoCall(true);
        } else {
          console.log("Доступ до камери або мікрофона відхилено");
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };
  useEffect(() => {
    requestPermissions();
  }, []);
  return (
    <>
      {videoCall && !!connectionData ? (
        <AgoraUIKit
          connectionData={connectionData}
          rtcCallbacks={rtcCallbacks}
          rtmCallbacks={rtmCallbacks}
        />
      ) : (
        <EndCallView
          consultation={route.params}
          onPress={() => {
            setVideoCall(true);
            runTimer();
          }}
          timer={timer}
        />
      )}
      <FailConsultationModal
        isVisible={showFailModal}
        onClose={() => {
          setShowFailModal(false);
        }}
        onPress={() => {
          //TODO add fail api call
          dispatch(consultationFail(route.params._id));
          setVideoCall(false);
          BackgroundTimer.stopBackgroundTimer();
          setShowFailModal(false);
        }}
      />
    </>
  );
};
