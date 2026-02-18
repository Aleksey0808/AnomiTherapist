import { Platform, Share } from "react-native";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import FormData from "form-data";
import { selectExpert } from "../../../../redux/auth/selectors";
import { getCurrentExpert } from "../../../../redux/auth/operations";
import { logOut } from "../../../../redux/auth/operations";
import { SafeContainer } from "../../../../utils/generalStyles.styled";
import {
  Container,
  ExpertInfoBox,
  PickerView,
  Img,
  BtnPicker,
  ExpertName,
  ScreensContainer,
  OneScreenBox,
  ScreenTitle,
  ScreenArrow,
  Logout,
  LogoutTitle,
  NameLetter,
  ImageBackGround,
  ModalFooterBox
} from "./DefaultProfileScreen.styled";
import {
  ModalFooter,
  ModalFooterBtnCancel,
  ModalFooterBtnSubmit,
  ModalFooterBtnSubmitText,
  ModalFooterBtnText,
  ModalHeader,
  ModalHeaderText,
  ModalBody,
  ModalBodyText,
  ModalView,
} from "../../HomeScreen/MeetingInvitationScreen/MeetingInvitationScreen.styled";
import { MainModal } from "../../../../components/MainModal/MainModal";
import Profile from "../../../../../assets/icons/Profile";
import UserNotifications from "../../../../../assets/icons/UserNotifications";
import Security from "../../../../../assets/icons/Security";
import Help from "../../../../../assets/icons/Help";
import Friends from "../../../../../assets/icons/Friends";
import Out from "../../../../../assets/icons/Out";
import Arrow from "../../../../../assets/icons/Arrow";
import Pencil from "../../../../../assets/icons/Pencil";
import {
  launchImageLibrary,
  launchCamera,
  ImageLibraryOptions,
  ImagePickerResponse,
  CameraOptions,
} from "react-native-image-picker";
import { uploadExpertImage } from "../../../../redux/auth/operations";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../../../../navigation/routes";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import { AppDispatch } from "../../../../redux/store";

export const DefaultProfileScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const expert = useSelector(selectExpert);
  const { name = "", avatar = null } = expert || {};
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();

  useEffect(() => {
    dispatch(getCurrentExpert());
  }, [dispatch]);

  const openImagePicker = () => {
    const options: ImageLibraryOptions = {
      mediaType: "photo",
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    launchImageLibrary(options, async (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log("Expert cancelled image picker");
      } else if (response.errorCode) {
        console.log("Image picker error: ", response.errorMessage);
      } else if (response.assets?.length) {
        const image = response.assets[0];
        if (image?.uri) {
          setSelectedImage(image.uri);

          const formData = new FormData();
          formData.append("avatar", {
            uri:
              Platform.OS === "android"
                ? image.uri
                : image.uri.replace("file://", ""),
            type: image.type,
            name: image.fileName,
          });
          await dispatch(uploadExpertImage(formData));
        }
      }
    });
  };

  const handleCameraLaunch = () => {
    const options: CameraOptions = {
      mediaType: "photo",
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    launchCamera(options, async (response: ImagePickerResponse) => {
      if (response.didCancel) {
        console.log("Expert cancelled camera");
      } else if (response.errorCode) {
        console.log("Camera Error: ", response.errorMessage);
      } else if (response.assets?.length) {
        const image = response.assets[0];
        if (image?.uri) {
          setSelectedImage(image.uri);
          const formData = new FormData();
          formData.append("avatar", {
            uri:
              Platform.OS === "android"
                ? image.uri
                : image.uri.replace("file://", ""),
            type: image.type,
            name: image.fileName,
          });
          await dispatch(uploadExpertImage(formData));
        }
      }
    });
  };

  const logout = () => {
    dispatch(logOut());
  };

  const showModal = (status: boolean) => {
    setModalVisible(status);
  };

  const onShare = async () => {
    try {
      const result = await Share.share({
        message: t("share_link_text"),
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {}
  };
  return (
    <SafeContainer>
      <ImageBackGround
        source={require("../../../../../assets/images/registration/RegistrationLogo.png")}
        resizeMode="contain"
      />
      <Container>
        <ExpertInfoBox>
          <PickerView onPress={openImagePicker} activeOpacity={1}>
            {avatar ? (
              <Img
                source={{
                  uri: `https://anomi.fra1.digitaloceanspaces.com/expert-avatars/${avatar}`,
                }}
                style={{ flex: 1 }}
                resizeMode="contain"
              />
            ) : (
              <Img
                source={{ uri: selectedImage }}
                style={{ flex: 1 }}
                resizeMode="cover"
              />
            )}
            <BtnPicker onPress={openImagePicker}>
              <Pencil />
            </BtnPicker>
          </PickerView>
          <ExpertName>{name}</ExpertName>
        </ExpertInfoBox>
        <ScreensContainer>
          <OneScreenBox
          onPress={() => navigation.navigate(ROUTES.EDIT_PROFILE)}
          >
            <Profile />
            <ScreenTitle style={{ marginLeft: 22 }}>
              {t("edit_profile")}
            </ScreenTitle>
            <ScreenArrow
              activeOpacity={0.8}
              onPress={() => navigation.navigate(ROUTES.EDIT_PROFILE)}
            >
              <Arrow />
            </ScreenArrow>
          </OneScreenBox>

          <OneScreenBox
            onPress={() => navigation.navigate(ROUTES.NOTIFICATIONS)}
          >
            <UserNotifications />
            <ScreenTitle>{t("notifications")}</ScreenTitle>
            <ScreenArrow
              activeOpacity={0.8}
              onPress={() => navigation.navigate(ROUTES.NOTIFICATIONS)}
            >
              <Arrow />
            </ScreenArrow>
          </OneScreenBox>

          <OneScreenBox onPress={() => navigation.navigate(ROUTES.SECURITY)}>
            <Security />
            <ScreenTitle style={{ marginLeft: 21 }}>
              {t("security")}
            </ScreenTitle>
            <ScreenArrow
              activeOpacity={0.8}
              onPress={() => navigation.navigate(ROUTES.SECURITY)}
            >
              <Arrow />
            </ScreenArrow>
          </OneScreenBox>

          <OneScreenBox
          onPress={() => navigation.navigate(ROUTES.HELP_CENTER)}
          >
            <Help />
            <ScreenTitle style={{ marginLeft: 18 }}>
              {t("help_center")}
            </ScreenTitle>
            <ScreenArrow
              activeOpacity={0.8}
              onPress={() => navigation.navigate(ROUTES.HELP_CENTER)}
            >
              <Arrow />
            </ScreenArrow>
          </OneScreenBox>

          <OneScreenBox onPress={onShare}>
            <Friends />
            <ScreenTitle style={{ marginLeft: 18 }}>
              {t("invite_friends")}
            </ScreenTitle>
            <ScreenArrow
              activeOpacity={0.8}
              // onPress={() => navigation.navigate("Friends")}
            >
              <Arrow />
            </ScreenArrow>
          </OneScreenBox>

          <Logout 
          // onPress={logout}
          onPress={() => showModal(true)}
          >
            <Out />
            <LogoutTitle>{t("logout")}</LogoutTitle>
          </Logout>
        </ScreensContainer>
        {modalVisible && (
            <MainModal
              modalVisible={modalVisible}
              showModal={showModal}
              position={"bottom"}
            >
              <ModalView>
                <ModalHeader>
                  <ModalHeaderText>{t("logout")}</ModalHeaderText>
                </ModalHeader>
                <ModalBody>
                  <ModalBodyText>
                    {t("logout_text")}
                  </ModalBodyText>
                </ModalBody>

                <ModalFooterBox>
                  <ModalFooterBtnCancel
                    activeOpacity={0.8}
                    onPress={() => showModal(false)}
                  >
                    <ModalFooterBtnText>{t("cancel")}</ModalFooterBtnText>
                  </ModalFooterBtnCancel>
                  <ModalFooterBtnSubmit
                    activeOpacity={0.8}
                    onPress={logout}
                  >
                    <ModalFooterBtnSubmitText>
                      {t("confirm_logout")}
                    </ModalFooterBtnSubmitText>
                  </ModalFooterBtnSubmit>
                </ModalFooterBox>
              </ModalView>
            </MainModal>
          )}
      </Container>
    </SafeContainer>
  );
};
