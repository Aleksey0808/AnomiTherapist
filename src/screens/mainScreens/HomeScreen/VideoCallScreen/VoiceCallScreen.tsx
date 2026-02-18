import React, { useRef, useState, useEffect } from "react";
// Import user interface elements
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
// Import components for obtaining Android device permissions
import { PermissionsAndroid, Platform } from "react-native";
// Import Agora SDK
import {
  ClientRoleType,
  createAgoraRtcEngine,
  IRtcEngine,
  ChannelProfileType,
} from "react-native-agora";
import LinearGradient from "react-native-linear-gradient";
import { BarIndicator } from "react-native-indicators";
import LeaveCall from "../../../../../assets/icons/LeaveCall";
import Mute from "../../../../../assets/icons/Mute";
import Speaker from "../../../../../assets/icons/Speaker";
import { useNavigation } from "@react-navigation/native";
import BackButton from "../../../../components/BackButton/BackButton";
import BackgroundTimer from "@boterop/react-native-background-timer";
import { Config } from "../../../../config";
import { StackNavigationProp, StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import { ROUTES } from "../../../../navigation/routes";
import { useTranslation } from "react-i18next";
import { EndCallView } from "./EndCallView";
import * as Sentry from "@sentry/react-native";
import { FailConsultationModal } from "./FailConsultationModal";
import { AppDispatch } from "../../../../redux/store";
import { consultationFail } from "../../../../redux/expert/expertOperations";
import { useDispatch } from "react-redux";

const appId = Config.agoraAppId; // Замініть на ваш App ID

const uid = 0;

type Props = StackScreenProps<RootStackParamList, ROUTES.VOICE_CALL>;

export const VoiceCallScreen = ({ route }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { callTokens, _id: channelName, user } = route?.params;
  const { expertToken: token } = callTokens;
  const { name, avatar } = user;
  const { t } = useTranslation();
  const navigation = useNavigation();
  const agoraEngineRef = useRef<IRtcEngine>(); // IRtcEngine instance
  const [isJoined, setIsJoined] = useState(false); // Whether the local user has joined the channel
  const [remoteUid, setRemoteUid] = useState(0); // Remote user UID
  const [message, setMessage] = useState(""); // User prompt message
  const [micMuted, setMicMuted] = useState<boolean>(false);
  const [speakerEnabled, setSpeakerEnabled] = useState<boolean>(true);
  const [engine, setEngine] = useState<RtcEngine | null>(null);
  const [timer, setTimer] = useState(0);
  const [userAlreadyJoined, setUserAlreadyJoined] = useState(false);
  const [remoteUserJoined, setRemoteUserJoined] = useState(false);
  const [showFailModal, setShowFailModal] = useState(false);

  const getPermission = async () => {
    if (Platform.OS === "android") {
      await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
    }
  };
  const showMessage = (msg: string) => {
    setMessage(msg);
  };
  // Initialize the engine when starting the App
  useEffect(() => {
    setupVideoSDKEngine();
  });
  const setupVideoSDKEngine = async () => {
    try {
      // Create RtcEngine after checking and obtaining device permissions
      if (Platform.OS === "android") {
        await getPermission();
      }
      agoraEngineRef.current = createAgoraRtcEngine();
      const agoraEngine = agoraEngineRef.current;
      setEngine(agoraEngine);
      agoraEngine.addListener("Warning", (warn) => {
        console.warn("Warning", warn);
      });

      agoraEngine.addListener("Error", (err) => {
        console.error("Error", err);
        console.warn(err.message);
        Sentry.setContext("voice call specialist", {
          consultationId: channelName,
        });
        Sentry.captureException(err);
      });

      // Register event callbacks
      agoraEngine.registerEventHandler({
        onJoinChannelSuccess: () => {
          showMessage("Successfully joined the channel: " + channelName);
          setIsJoined(true);
          setUserAlreadyJoined(true);
        },
        onUserJoined: (_connection, Uid) => {
          setRemoteUserJoined(true);
          setRemoteUid(Uid);
        },
        onUserOffline: (_connection, Uid) => {
          // showMessage("Remote user " + Uid + " has left the channel");
          setRemoteUserJoined(false);
          setRemoteUid(0);
        },
      });
      // Initialize the engine
      agoraEngine.initialize({
        appId: appId,
      });
    } catch (e) {
      console.log(e);
    }
  };
  const failConsultation = () => {
    if (userAlreadyJoined && remoteUserJoined) return;
    if (!remoteUserJoined) setShowFailModal(true);
  };
  // Define the join method called after clicking the join channel button
  const join = async () => {
    if (isJoined) {
      return;
    }
    try {
      // Set the channel profile type to communication after joining the channel
      agoraEngineRef.current?.setChannelProfile(
        ChannelProfileType.ChannelProfileCommunication
      );
      // Call the joinChannel method to join the channel
      agoraEngineRef.current?.joinChannel(token, channelName, uid, {
        // Set the user role to broadcaster
        clientRoleType: ClientRoleType.ClientRoleBroadcaster,
      });
      BackgroundTimer.runBackgroundTimer(() => {
        setTimer((prevState) => prevState + 1);
      }, 1000);
      BackgroundTimer.setTimeout(() => {
        failConsultation(); // Викликаємо функцію після 15 хв
      }, 900 * 1000); // 900 секунд = 15 хвилин
    } catch (e) {
      console.log(e);
    }
  };
  // Define the leave method called after clicking the leave channel button
  const leave = () => {
    try {
      // Call the leaveChannel method to leave the channel
      agoraEngineRef.current?.leaveChannel();
      setRemoteUid(0);
      setIsJoined(false);
      // setUserAlreadyJoined(false);
      BackgroundTimer.stopBackgroundTimer();
      setTimer(0);
    } catch (e) {
      console.log(e);
    }
  };

  const toggleMic = async () => {
    if (engine) {
      try {
        await engine.muteLocalAudioStream(!micMuted);
        setMicMuted(!micMuted);
      } catch (err) {
        console.error("ToggleMicError", err);
        setError(err.message);
      }
    }
  };

  const toggleSpeaker = async () => {
    if (engine) {
      try {
        await engine.setEnableSpeakerphone(!speakerEnabled);
        setSpeakerEnabled(!speakerEnabled);
      } catch (err) {
        console.error("ToggleSpeakerError", err);
        setError(err.message);
      }
    }
  };

  const renderNotJoinedView = () => {
    if (userAlreadyJoined && !isJoined) {
      return (
        <EndCallView
          consultation={route.params}
          timer={timer / 60} // convert to minutes
          onPress={() => {
            join();
          }}
        />
      );
    } else if (!userAlreadyJoined && !isJoined) {
      return (
        <View style={styles.beforeJoinedContainer}>
          <Text style={styles.beforeJoinedContainerText}>
            {t("start_a_call_title")}
          </Text>
          <Pressable style={styles.beforeJoinedContainerButton} onPress={join}>
            <Text style={styles.beforeJoinedContainerButtonText}>
              {t("start_a_call_button")}
            </Text>
          </Pressable>
        </View>
      );
    }
  };

  // Render the user interface
  return (
    <View style={styles.main}>
      <LinearGradient
        colors={["#f6baf8", "#ec8fea", "#49cef2"]}
        style={{
          width: "100%",
          height: "100%",
          justifyContent: "space-between",
        }}
      >
        {!isJoined && !userAlreadyJoined && (
          <View
            style={{
              position: "absolute",
              top: 70,
              left: 24,
              width: 40,
              height: 40,
              zIndex: 1,
            }}
          >
            <BackButton />
          </View>
        )}

        {isJoined ? (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
            }}
          >
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              {!!avatar ? (
                <Image
                  source={{
                    uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${avatar}`,
                  }}
                  style={{
                    width: 200,
                    height: 200,
                    borderRadius: 100,
                    marginBottom: 24,
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 200,
                    height: 200,
                    borderRadius: 100,
                    marginBottom: 24,
                    backgroundColor: "#D70240",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ fontSize: 80, color: "#fff" }}>
                    {name.split(" ").map((elem) => elem.substring(0, 1))}
                  </Text>
                </View>
              )}
              <Text
                style={{
                  fontSize: 24,
                  color: "#fff",
                  fontWeight: "bold",
                  marginBottom: 12,
                }}
              >
                {name}
              </Text>
              <Text style={{ fontSize: 16, color: "#fff" }}>
                {new Date(timer * 1000).toISOString().slice(14, 19)}
              </Text>
              {!remoteUserJoined && (
                <Text style={{ fontSize: 16, color: "#fff", marginTop: 20 }}>
                  {t("waiting_user_to_join") + "..."}
                </Text>
              )}
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                paddingBottom: 50,
              }}
            >
              <Pressable
                style={{
                  backgroundColor: "rgba(240,240,240, 0.32)",
                  width: 68,
                  height: 68,
                  borderRadius: 34,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={toggleSpeaker}
              >
                <Speaker />
              </Pressable>
              <Pressable
                style={{
                  backgroundColor: "rgba(240,240,240, 0.32)",
                  width: 68,
                  height: 68,
                  borderRadius: 34,
                  alignItems: "center",
                  justifyContent: "center",
                  marginHorizontal: 20,
                }}
                onPress={toggleMic}
              >
                <Mute />
              </Pressable>
              <Pressable
                style={{
                  backgroundColor: "#ff5721",
                  width: 68,
                  height: 68,
                  borderRadius: 34,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={leave}
              >
                <LeaveCall />
              </Pressable>
            </View>
          </View>
        ) : (
          renderNotJoinedView()
        )}
      </LinearGradient>
      <FailConsultationModal
        isVisible={showFailModal}
        onClose={() => {
          setShowFailModal(false);
        }}
        onPress={() => {
          //TODO add fail api call
          dispatch(consultationFail(route.params._id));
          leave();
        }}
      />
    </View>
  );
};

// Define user interface styles
const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 25,
    paddingVertical: 4,
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: "#0055cc",
    margin: 5,
  },
  main: { width: "100%", height: "100%", alignItems: "center" },
  scroll: { flex: 1, backgroundColor: "#ddeeff", width: "100%" },
  scrollContainer: { alignItems: "center" },
  videoView: { width: "90%", height: 200 },
  btnContainer: { flexDirection: "row", justifyContent: "center" },
  head: { fontSize: 24, color: "#fff", fontWeight: "bold" },
  beforeJoinedContainer: {
    paddingBottom: 70,
    paddingHorizontal: 48,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  beforeJoinedContainerText: {
    color: "#fff",
    fontSize: 24,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
    marginBottom: 24,
  },
  beforeJoinedContainerButton: {
    backgroundColor: "#51a488",
    padding: 20,
    borderRadius: 32,
  },
  beforeJoinedContainerButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
