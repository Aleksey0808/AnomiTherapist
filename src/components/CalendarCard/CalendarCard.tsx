import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import {
  Container,
  TimeBox,
  CardMeet,
  Time,
  TimeEnd,
  CardTitle,
  UserInfoBox,
  UserName,
  Img,
  TextBox,
} from "./CalendarCard.styled";
import { translateCall, endTime } from "../../helpers/endTime";
import CircleMore from "../../../assets/icons/CircleMore";
import { Consultation } from "../../types/consultation/Consultation";
import { CalendarModal } from "../Modal/Modal";
import { ROUTES } from "../../navigation/routes";
import { RootStackParamList } from "../../navigation/stackProps";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";

interface Props {
  consultation: Consultation;
}

export const CalendarCard = ({ consultation }: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { _id, user, communicationType, date } = consultation;
  console.log("id", _id);

  const { avatar, name } = user;
  const endConsultation = endTime(date.time);
  const call = translateCall(communicationType);
  const [modalVisible, setModalVisible] = useState(false);

  const showModal = (boolean: boolean) => {
    setModalVisible(boolean);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const onClick = () => {
    showModal(true);
  };

  const toComplain = () => {
    navigation.navigate(ROUTES.COMPLAINT, {
      consultationId: _id,
    });
  };

  const toDismiss = () => {
    navigation.navigate(ROUTES.CANCEL, { consultation });
  };

  return (
    <Container>
      <TimeBox>
        <Time>{date.time.replace("-", ":")}</Time>
        <TimeEnd>{endConsultation?.replace("-", ":")}</TimeEnd>
      </TimeBox>
      <CardMeet>
        <TextBox>
          <CardTitle>{call}</CardTitle>
          <UserInfoBox>
            {avatar ? (
              <Img
                source={{
                  uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${avatar}`,
                }}
              />
            ) : (
              <Img source={require("../../../assets/images/defaultUser.png")} />
            )}
            <UserName>{name}</UserName>
          </UserInfoBox>
        </TextBox>
        <TouchableOpacity onPress={onClick}>
          <CircleMore />
        </TouchableOpacity>
      </CardMeet>
      <CalendarModal
        isVisible={modalVisible}
        onClose={closeModal}
        onComplaint={toComplain}
        onDismiss={toDismiss}
      />
    </Container>
  );
};
