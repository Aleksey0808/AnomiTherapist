import { useNavigation } from "@react-navigation/native";
import React from 'react';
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
  Button,
  ButtonText,
} from "./CardVisit.styled";
import { translateDate, today, translateChat } from "./helpers";
import { useTranslation } from "react-i18next";

export const CardVisit = React.memo(({ item, connection }) => {
  const navigation = useNavigation();
  const { _expertId, _id, date, user, communicationType, details } = item;
  const { t } = useTranslation();
  const year = date.day.slice(0, 4);
  const day = date.day.slice(8, 10);
  const month = translateDate(date.day);
  const todayDay = today(date.day);

  const onClick = () => {
    navigation.navigate("MeetingInvitation", {
      consultation: item,
      screen: connection,
    });
  };

  return ( 
    <>
   <Container
      style={{
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        shadowColor: "rgb(4, 6, 15)",
        shadowOpacity: 0.05,
        elevation: 5,
        marginHorizontal: "auto",
      }}
    >
      <Wrapper>
        <AvatarDefault
          source={{
            uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
          }}
          style={{ height: 100, width: 100 }}
        />
        <InfoContainer>
          <Name>{user.name}</Name>
          <ConnectContainer>
            <Chat>{t("communicationType_" + communicationType)} - </Chat>
            <ConnectWrapper border={connection}>
              <TextChat border={connection}>{connection}</TextChat>
            </ConnectWrapper>
          </ConnectContainer>
          {todayDay ? (
            <Time>{todayDay}</Time>
          ) : (
            <Time>
              {day} {month} {year}р | {date.time}
            </Time>
          )}
        </InfoContainer>
      </Wrapper>
      {/* {connection !== "Скасовано" && ( */}
        <Button onPress={onClick} isSubmitting={true} activeOpacity={0.8}>
        <ButtonText>{connection !== "Скасовано" ? t("join") : t("details_of_meeting")}</ButtonText>
        </Button>
      {/* )} */}
    </Container>
    </>
   
  );
});
