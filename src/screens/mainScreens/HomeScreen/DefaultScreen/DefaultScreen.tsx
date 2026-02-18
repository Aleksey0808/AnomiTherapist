import { useEffect, useMemo } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { selectExpert } from "../../../../redux/auth/selectors";
import {
  selectNotifications,
} from "../../../../redux/expert/expertSelectors";
import { getCurrentExpert } from "../../../../redux/auth/operations";
import {
  getFutureConsultations,
  getNotifications,
} from "../../../../redux/expert/expertOperations";
import { Calendar } from "./Calendar";
import {
  Header,
  HeaderBox,
  Notify,
  NotifyQuantity,
  ProfileInfoView,
  ProfileInfoViewTitle,
  ProfileInfoViewText,
  ProfileInfoViewBtn,
  ProfileInfoViewBtnText,
} from "./DefaultScreen.styled";

import Notifications from "../../../../../assets/icons/Notifications";
import { useTranslation } from "react-i18next";
import { AppDispatch } from "../../../../redux/store";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import { StackScreenProps } from "@react-navigation/stack";
import { ROUTES } from "../../../../navigation/routes";
import messaging from "@react-native-firebase/messaging";
import { PermissionsAndroid } from "react-native";
import Firebase from "@react-native-firebase/app";
import { useFirebase } from "../../../../hooks/useFirebase";
import { SafeContainer } from "../../../../components/SafeContainer/SafeContainer";

type Props = StackScreenProps<RootStackParamList, ROUTES.HOME>;

export const DefaultScreen = ({ route }: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const expert = useSelector(selectExpert);

  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { defaultSchedule } = expert;
  const { requestUserPermissionAndGetFirebaseToken } = useFirebase();
  console.log("defaulta", expert);
  
  useEffect(() => {
    requestUserPermissionAndGetFirebaseToken();
  }, []);

  const userNotification = useSelector(selectNotifications);
  const notification = useMemo(() => {
    return userNotification.filter((item) => item.new) || [];
  }, [userNotification]);

  useEffect(() => {
    dispatch(getCurrentExpert());
    dispatch(getFutureConsultations(1));
    dispatch(getNotifications(1));
  }, [dispatch]);

  const handleGoWelcomeScreen = () => {
    navigation.navigate(ROUTES.SELECT_WORKING_DAYS);
  };

  return (
    <SafeContainer>
      {/* <Container> */}
      <Header>
        <HeaderBox>
          <Image
            style={{ width: 140, height: 40 }}
            source={require("../../../../../assets/images/Logo.png")}
          />
        </HeaderBox>
        <HeaderBox>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Notifications")}
          >
            <Notify>
              <Notifications />
              <NotifyQuantity>{notification.length}</NotifyQuantity>
            </Notify>
          </TouchableOpacity>
        </HeaderBox>
      </Header>
      {!defaultSchedule && (
        <ProfileInfoView>
          <ProfileInfoViewTitle>{t("profile_setting")}</ProfileInfoViewTitle>
          <ProfileInfoViewText>
            {t("start_setting_up_your_profile")}
          </ProfileInfoViewText>
          <ProfileInfoViewBtn>
            <ProfileInfoViewBtnText onPress={handleGoWelcomeScreen}>
              {t("common_lets_begin")}
            </ProfileInfoViewBtnText>
          </ProfileInfoViewBtn>
        </ProfileInfoView>
      )}

      <Calendar route={route.name} navigation={handleGoWelcomeScreen} />

      {/* </Container> */}
    </SafeContainer>
  );
};
