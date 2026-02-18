import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  Container,
  Wrapper,
  AvatarDefault,
  InfoContainer,
  Name,
  ConnectContainer,
  Time,
  Chat,
  ConnectWrapper,
  TextChat,
  ButtonWrapper,
  Button,
  ButtonText,
  Icon,
} from "./CardUser.styled";
import { translateDate, today, translateChat } from "./helpers";
import { useTranslation } from "react-i18next";
import Phone from "../../../assets/icons/Phone";
import VideoCall from "../../../assets/icons/VideoCall";
import User from "../../../assets/icons/UserDefault";
import { useDispatch, useSelector } from "react-redux";
import {
  consultationApprove,
  getFutureConsultations,
} from "../../redux/expert/expertOperations";
import moment from "moment";

export const CardUser = ({ consultation, connection }) => {
  const [value, setValue] = useState(true);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const navigation = useNavigation();
  const { _expertId, _id, date, userInfo, details, communicationType, user } =
    consultation;
  const { t } = useTranslation();
  const communication = translateChat(communicationType);
  const dispatch = useDispatch();
  const year = date.day.slice(0, 4);
  const day = date.day.slice(8, 10);
  const month = moment(date.day).format('MMMM');
  const todayDay = moment().format('YYYY-MM-DD') === date.day ? t("today") : null;
  const meetingDate = `${date.day} ${date.time}`;

  useEffect(() => {
    const meetingMoment = moment(meetingDate, 'YYYY-MM-DD HH:mm');
    const timeMinusFiveMinutes = meetingMoment.clone().subtract(5, 'minutes');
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

  return (
    <Container
      style={{
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        shadowColor: "rgb(4, 6, 15)",
        shadowOpacity: 0.05,
        elevation: 5,
        marginHorizontal: 4,
        marginVertical: 18,
      }}
    >
      <Wrapper>
        {user.avatar ? (
          <AvatarDefault
            source={{
              uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
            }}
            style={{ height: 100, width: 100 }}
          />
        ) : (
          <User size={100} />
        )}
        <InfoContainer>
          <Name>{userInfo.fullName}</Name>
          <ConnectContainer>
            <Chat>{communication}</Chat>
            <Icon>
              {communicationType === "call" ? <Phone /> : <VideoCall />}
            </Icon>
          </ConnectContainer>
          {todayDay ? (
            <Time>{todayDay}</Time>
          ) : (
            <Time>
              {day} {month} {year}р | {date.time}
            </Time>
          )}
          {/* <Time>01 06 2024р | 12:00</Time> */}
        </InfoContainer>
      </Wrapper>
      <ButtonWrapper>
        <Button
          onPress={() =>
            navigation.navigate("MeetingInvitation", {
              consultation,
              screen: "invitation_to_a_meeting",
            })
          }
          isSubmitting={true}
          activeOpacity={0.8}
          border={"bg"}
        >
          <ButtonText border={"bg"}>{t("record_details")}</ButtonText>
        </Button>
        <Button
         onPress={() => {
          isButtonDisabled
            ? onClick({ ...consultation, value })
            : meeting();
        }}
          // onPress={() => onClick({ ...consultation, value })}
          isSubmitting={true}
          activeOpacity={0.8}
          border={details.isApproved.status === "approved" ? "disabled" : "noBg"}
          disabled={details.isApproved.status === "approved" && isButtonDisabled ? true : false }
        >
          <ButtonText border={"noBg"}>{details.isApproved.status === "approved" ? t("connect") : t("confirm")}</ButtonText>
        </Button>
      </ButtonWrapper>
    </Container>
  );
};
