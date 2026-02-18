import { View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTranslation } from "react-i18next";

import { WelcomeScreen } from "../screens/previewScreens/WelcomeScreen/WelcomeScreen";
import { LoginScreen } from "../screens/auth/LoginScreen/LoginScreen";
import { ForgotPasswordScreen } from "../screens/auth/ForgotPasswordScreen/ForgotPasswordScreen";
import { CodeVerificationScreen } from "../screens/auth/CodeVerificationScreen/CodeVerificationScreen";
import { CreateNewPassword } from "../screens/auth/CreateNewPassword/CreateNewPassword";
import { CalendarScreen } from "../screens/mainScreens/CalendarScreen/CalendarScreen";
import { DefaultScreen } from "../screens/mainScreens/HomeScreen/DefaultScreen/DefaultScreen";
import { NotificationScreen } from "../screens/mainScreens/HomeScreen/NotificationScreen/NotificationScreen";
import { DefaultProfileScreen } from "../screens/mainScreens/ProfileScreen/DefaultProfileScreen/DefaultProfileScreen";
import { MeetingInvitationScreen } from "../screens/mainScreens/HomeScreen/MeetingInvitationScreen/MeetingInvitationScreen";
import BackButton from "../components/BackButton/BackButton";
import { CancelVisitScreen } from "../screens/mainScreens/HomeScreen/CancelVisitScreen/CancelVisitScreen";
import { MyVisitsScreen } from "../screens/mainScreens/MyVisitsScreen/MyVisitsScreen";
import { SelectWorkingDaysScreen } from "../screens/mainScreens/HomeScreen/SelectWorkingDaysScreen/SelectWorkingDaysScreen";
import { SelectWorkingHoursScreen } from "../screens/mainScreens/HomeScreen/SelectWorkingHoursScreen/SelectWorkingHoursScreen";
import { GeneralInfoScreen } from "../screens/mainScreens/HomeScreen/GeneralInfoScreen/GeneralInfoScreen";
import { EndSessionScreen } from "../screens/mainScreens/MyVisitsScreen/EndSessionScreen/EndSessionScreen";
import { LeaveRatingScreen } from "../screens/mainScreens/MyVisitsScreen/LeaveRatingScreen/LeaveRatingScreen";
import { ComplaintScreen } from "../screens/mainScreens/MyVisitsScreen/CompliantScreen/ComplaintScreen";
import { TabBar } from "../components/TabBar/TabBar";
import { EditProfileScreen } from "../screens/mainScreens/ProfileScreen/EditProfileScreen/EditProfileScreen";
import { HelpCenterScreen } from "../screens/mainScreens/ProfileScreen/HelpCenterScreen/HelpCenterScreen";
import { SecurityScreen } from "../screens/mainScreens/ProfileScreen//SecurityScreen/SecurityScreen";
import { DeleteReasonScreen } from "../screens/mainScreens/ProfileScreen/SecurityScreen/DeleteReasonScreen/DeleteReasonScreen";
import { EnterPassword } from "../screens/mainScreens/ProfileScreen/SecurityScreen/EnterPasswordScreen/EnterPasswordScreen";
import { ChangePasswordScreen } from "../screens/mainScreens/ProfileScreen/SecurityScreen/ChangePasswordScreen/ChangePasswordScreen";
import { RootStackParamList } from "./stackProps";
import { ROUTES } from "./routes";
import { VoiceCallScreen } from "../screens/mainScreens/HomeScreen/VideoCallScreen/VoiceCallScreen";
import { VideoCallScreen } from "../screens/mainScreens/HomeScreen/VideoCallScreen/VideoCallScreen";

const MainStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<RootStackParamList>();

const Main = () => {
  const { t } = useTranslation();
  return (
    <MainTab.Navigator tabBar={TabBar}>
      <MainTab.Screen
        name={ROUTES.HOME}
        component={DefaultScreen}
        options={{
          headerShown: false,
        }}
      />
      <MainTab.Screen
        name={ROUTES.CALENDAR}
        component={CalendarScreen}
        options={{
          headerShown: false,
        }}
      />
      <MainTab.Screen
        name={ROUTES.VISITS}
        component={MyVisitsScreen}
        options={{
          headerShown: false,
        }}
      />
      <MainTab.Screen
        name={ROUTES.PROFILE}
        component={DefaultProfileScreen}
        options={{
          headerShown: false,
        }}
      />
    </MainTab.Navigator>
  );
};
const useRoute = (isAuth: boolean) => {
  if (!isAuth) {
    return (
      <MainStack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          gestureEnabled: false,
          header: () => (
            <View style={{ paddingHorizontal: 24, paddingTop: 5 }}>
              <BackButton />
            </View>
          ),
        }}
      >
        <MainStack.Screen
          name={ROUTES.WELCOME}
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name={ROUTES.LOGIN}
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name={ROUTES.FORGOT_PASSWORD}
          component={ForgotPasswordScreen}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name={ROUTES.VERIFICATION_CODE}
          component={CodeVerificationScreen}
          options={{ headerShown: false }}
        />
        <MainStack.Screen
          name={ROUTES.NEW_PASSWORD}
          component={CreateNewPassword}
          options={{ headerShown: false }}
        />
      </MainStack.Navigator>
    );
  }

  //uncomment when all other screens will be added
  return (
    <MainStack.Navigator>
      <MainStack.Screen
        name={"Main"}
        component={Main}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.NOTIFICATIONS}
        component={NotificationScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.SELECT_WORKING_DAYS}
        component={SelectWorkingDaysScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.SELECT_WORKING_HOURS}
        component={SelectWorkingHoursScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.GENERAL_INFO}
        component={GeneralInfoScreen}
        options={{ headerShown: false }}
      />

      <MainStack.Screen
        name={ROUTES.MEETING_INVITATION}
        component={MeetingInvitationScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.CANCEL}
        component={CancelVisitScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.END}
        component={EndSessionScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.RATING}
        component={LeaveRatingScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.COMPLAINT}
        component={ComplaintScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.VOICE_CALL}
        component={VoiceCallScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name={ROUTES.VIDEO_CALL}
        component={VideoCallScreen}
        options={{ headerShown: false }}
      />
         <MainStack.Screen
        name={ROUTES.EDIT_PROFILE}
        component={EditProfileScreen}
        options={{
          headerShown: false,
        }}
      />
       <MainStack.Screen
        name={ROUTES.HELP_CENTER}
        component={HelpCenterScreen}
        options={{
          headerShown: false,
        }}
      />
      <MainStack.Screen
        name={ROUTES.SECURITY}
        component={SecurityScreen}
        options={{
          headerShown: false,
        }}
      />
       <MainStack.Screen
        name={ROUTES.CHANGE_PASSWORD}
        component={ChangePasswordScreen}
        options={{
          headerShown: false,
        }}
      />

<MainStack.Screen
        name={ROUTES.DELETE_REASON}
        component={DeleteReasonScreen}
        options={{
          headerShown: false,
        }}
      />
      <MainStack.Screen
        name={ROUTES.ENTER_PASSWORD}
        component={EnterPassword}
        options={{
          headerShown: false,
        }}
      />
    </MainStack.Navigator>
  );
};

export default useRoute;
