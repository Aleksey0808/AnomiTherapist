import React, { useState, useEffect } from "react";
import { View, ScrollView, Platform } from "react-native";
import {
  Container,
  User,
  UserContainer,
  AvatarDefault,
  Name,
  Btn,
  ButtonText,
  Wrapper,
  Wrap,
  Title,
  Info,
  Scroll,
  ScrollWrapper,
  Problem,
  CardWrapper,
  Card,
  Icon,
  Time,
  TimeText,
  InfoCard,
  BtnContainer,
  BtnWrapper,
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
} from "./MeetingInvitationScreen.styled";
import BackButton from "../../../../components/BackButton/BackButton";
import {
  translateDate,
  today,
  translateChat,
} from "../../../../helpers/meetingInvitation";
import { Button } from "../../../../components/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { MainModal } from "../../../../components/MainModal/MainModal";
import { showToast } from "../../../../helpers/toast/showToast";
import moment from "moment";
import { useTranslation } from "react-i18next";
import Phone from "../../../../../assets/icons/Phone";
import VideoCall from "../../../../../assets/icons/VideoCall";
import UserIcon from "../../../../../assets/icons/UserDefault";
import {
  consultationApprove,
  getFutureConsultations,
} from "../../../../redux/expert/expertOperations";
import { ReviewModal, ApproveModal } from "../../../../components/Modal/Modal";
import { ROUTES } from "../../../../navigation/routes";
import { SafeContainer } from "../../../../components/SafeContainer/SafeContainer.tsx";
import { colors } from "../../../../utils/colors";

export const MeetingInvitationScreen = ({ route, navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [approve, setApprove] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { consultation, screen } = route.params;
  const { _id, date, user, details } = consultation;
  const year = date.day.slice(0, 4);
  const day = date.day.slice(8, 10);
  const month = moment(date.day).format("MMMM");
  const time = `${date.time.slice(0, 2)}-50`;
  const todayDay =
    moment().format("YYYY-MM-DD") === date.day ? t("today") : null;
  const meetingDate = `${date.day} ${date.time}`;
  console.log(route.params.screen === "scheduled_meeting"
  ? translateChat(consultation.communicationType)
  : details.isApproved.status === "approved"
  ? t("connect")
  : t("confirm")
  ? screen === "Скасовано"
  : t("to_complain"));

  useEffect(() => {
    const meetingMoment = moment(meetingDate, "YYYY-MM-DD HH:mm");
    const timeMinusFiveMinutes = meetingMoment.clone().subtract(5, "minutes");
    const now = moment();

    if (now.isBefore(timeMinusFiveMinutes)) {
      const timeUntilActivation = timeMinusFiveMinutes.diff(now);

      const timeout = setTimeout(() => {
        setIsButtonDisabled(false);
      }, timeUntilActivation);

      return () => clearTimeout(timeout);
    } else {
      setIsButtonDisabled(false);
    }
  }, [meetingDate]);

  const onClick = async (consultation) => {
    await dispatch(consultationApprove(consultation));
    dispatch(getFutureConsultations(1));
    navigation.navigate("Home");
  };

  const showModal = (boolean) => {
    setModalVisible(boolean);
  };

  const showModalApprove = (boolean) => {
    setApprove(boolean);
  };

  const closeModal = (boolean) => {
    setApprove(boolean);
  };

  const onSubmit = () => {
    setModalVisible(false);
    navigation.navigate("CancelVisit", { consultation });
  };

  const meeting = () => {
    try {
      if (consultation.communicationType === "video") {
        navigation.navigate(ROUTES.VIDEO_CALL, { ...consultation });
      } else {
        navigation.navigate(ROUTES.VOICE_CALL, { ...consultation });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const complain = () => {
    navigation.navigate(ROUTES.COMPLAINT, {
      consultationId: consultation._id,
    });
  };

  return (
    <SafeContainer>
      <ScrollView>
        <BackButton text={t(route.params.screen)} />
        <User
          style={{
            shadowOffset: { width: 0, height: 5 },
            shadowRadius: 10,
            shadowColor: "rgb(4, 6, 15)",
            shadowOpacity: 0.1,
            elevation: 5,
            marginHorizontal: Platform === "ios" ? 0 : 1,
          }}
        >
          <UserContainer>
            {user.avatar ? (
              <AvatarDefault
                source={{
                  uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
                }}
              />
            ) : (
              <UserIcon size={50} />
            )}
            <Name>{user.name}</Name>
          </UserContainer>
        </User>
        <Wrapper>
          <Title>{t("scheduled_meeting")}</Title>
          {todayDay ? (
            <Info>{todayDay}</Info>
          ) : (
            <Info>
              {day} {month} {year}
            </Info>
          )}
          <Info>{`${date.time} - ${time} (50 ${t("minutes")})`}</Info>
          <Title>{t("information_about_me")}</Title>
          <Wrap>
            <Info>{`${t("full_name")}:`}</Info>
            <Info> {consultation.userInfo.fullName}</Info>
          </Wrap>
          <Wrap>
            <Info>{`${t("gender")}:`}</Info>
            <Info> {consultation.userInfo.gender}</Info>
          </Wrap>
          <Wrap>
            <Info>{`${t("age")}:`}</Info>
            <Info> {consultation.userInfo.age}</Info>
          </Wrap>
          <Wrap>
            <Info>{`${t("problem")}:`}</Info>
            <Info> {consultation.userInfo.problem} </Info>
          </Wrap>
          <ScrollWrapper>
            <Info>{`${t("description_of_the_problem")}:`}</Info>
            <ScrollView>
              <Scroll>
                <Problem
                  seeMoreText={t("more")}
                  seeLessText={t("less")}
                  numberOfLines={2}
                  seeMoreStyle={{ color: "#429DF0" }}
                  seeLessStyle={{ color: "#429DF0" }}
                >
                  {consultation.userInfo.problemDescription}
                </Problem>
              </Scroll>
            </ScrollView>
          </ScrollWrapper>
        </Wrapper>
        <CardWrapper
          style={{
            shadowOffset: { width: 0, height: 5 },
            shadowRadius: 10,
            shadowColor: "rgb(4, 6, 15)",
            shadowOpacity: 0.1,
            elevation: 5,
          }}
        >
          <Title>{t("your_type_of_communication")}</Title>
          <Card>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon>
                {consultation.communicationType === "call" ? (
                  <Phone />
                ) : (
                  <VideoCall />
                )}
              </Icon>
              <View>
                <Name>{translateChat(consultation.communicationType)}</Name>
                <InfoCard>{t("message_in_chat_with_doctor")}</InfoCard>
              </View>
            </View>
            <View>
              <Time>50 хв.</Time>
              <TimeText>({t("minutes_short")}</TimeText>
            </View>
          </Card>
        </CardWrapper>
        <BtnContainer>
          <View>
            {screen === "Скасовано" ? (
              <Button
                disabled={false}
                text={t("to_complain")}
                bg={colors.buttons.btnRed}
                onPress={() => complain()}
              />
            ) : (
              <Button
                disabled={
                  details.isApproved.status === "approved" && isButtonDisabled
                    ? true
                    : false
                }
                text={
                  route.params.screen === "scheduled_meeting"
                  ? translateChat(consultation.communicationType)
                  : details.isApproved.status === "approved"
                  ? t("connect")
                  : screen === "Скасовано"
                  ? t("to_complain")
                  : t("confirm")
                }
                bg={"#429DF0"}
                onPress={() => {
                  !isButtonDisabled ? meeting() : showModalApprove(true);
                }}
              />
            )}
            <BtnWrapper>
              <Btn
                onPress={() => {
                  if (
                    moment().add(1, "days").format("YYYY-MM-DD") === date.day ||
                    moment().format("YYYY-MM-DD") === date.day
                  ) {
                    showToast(
                      "err",
                      `${t("common_error")}!`,
                      t(
                        "you_cannot_reschedule_meeting_24_hours_before_it_starts"
                      )
                    );
                    return;
                  }
                  showModal(true);
                }}
                isSubmitting={true}
                activeOpacity={0.8}
              >
                <ButtonText>
                  {t("cancel")}{" "}
                  {`${translateChat(
                    consultation.communicationType
                  ).toLowerCase()}`}
                </ButtonText>
              </Btn>
            </BtnWrapper>
          </View>
        </BtnContainer>
        <ApproveModal
          isVisible={approve}
          onClose={() => closeModal(false)}
          onPress={() => onClick({ ...consultation, value: true })}
        />
        {modalVisible && (
          <MainModal
            modalVisible={modalVisible}
            showModal={showModal}
            position={"bottom"}
          >
            <ModalView>
              <ModalHeader>
                <ModalHeaderText>{t("canceling_a_meeting")}</ModalHeaderText>
              </ModalHeader>
              <ModalBody>
                <ModalBodyText>
                  {t("are_you_sure_you_want_to_cancel_meeting")}
                </ModalBodyText>
              </ModalBody>

              <ModalFooter>
                <ModalFooterBtnCancel
                  activeOpacity={0.8}
                  onPress={() => showModal(false)}
                >
                  <ModalFooterBtnText>{t("common_back")}</ModalFooterBtnText>
                </ModalFooterBtnCancel>
                <ModalFooterBtnSubmit
                  activeOpacity={0.8}
                  onPress={() => onSubmit()}
                >
                  <ModalFooterBtnSubmitText>
                    {t("yes_cancel")}
                  </ModalFooterBtnSubmitText>
                </ModalFooterBtnSubmit>
              </ModalFooter>
            </ModalView>
          </MainModal>
        )}
      </ScrollView>
    </SafeContainer>
  );
};
