export type RootStackParamList = {
  Home: {route: string};
  Calendar: {route: string, navigation: void};
  Visits: undefined;
  Profile: undefined;
  WelcomeScreen: undefined;
  Registration: undefined;
  Login: undefined;
  ForgotPassword: { email: string };
  VerificationCode: { email: string };
  NewPassword: { email: string; verCode: string };
  Notifications: undefined;
  MeetingInvitation: undefined;
  SelectWorkingDays: undefined;
  SelectWorkingHours: undefined;
  GeneralInfo: undefined;
  CancelVisit: undefined; // TODO add correct type
  EndSession: undefined; // TODO add correct type
  Rating: { user: any; consultationId: string }; // TODO add correct type
  Complaint: {consultationId: string};
  Meet: { callId: string; item: any }; // TODO add correct type
  VideoCallScreen: { callTokens: { expertToken: string }; _id: string };
  VoiceCallScreen: {
    callTokens: { expertToken: string };
    _id: string;
    user: { name: string; avatar: string };
  };
  ChangePassword: undefined;
  DeleteReason: undefined;
};
