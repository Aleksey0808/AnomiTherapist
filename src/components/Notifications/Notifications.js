import { Text, Image } from "react-native";
import { time, icons, getCodeMessage } from "../../helpers/notifications";
import { initLocalization } from "../../localization";

import * as NotificationsStyled from "./Notifications.styled";
initLocalization();

export const Notifications = ({ notify }) => {
  
  const { code, createdAt } = notify;

  const translatedMessage = getCodeMessage(code);
  const year = createdAt.slice(0, 4);
  const month = String(createdAt.slice(5, 7));
  const day = createdAt.slice(8, 10);
  const hour = createdAt.slice(11, 16);
  const monthTranslate = time(month);
  const iconFormat = icons(code);

  return (
    <NotificationsStyled.Container
      style={{
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        shadowColor: "rgb(4, 6, 15)",
        shadowOpacity: 0.1,
        elevation: 5,
      }}
    >
      {notify.new && <NotificationsStyled.New></NotificationsStyled.New>}
      <NotificationsStyled.Wrapper>
        <NotificationsStyled.Info>
          <NotificationsStyled.Icon bg={code}>
            {iconFormat}
          </NotificationsStyled.Icon>
          <NotificationsStyled.WrapperTitle>
            <NotificationsStyled.Title>
              {translatedMessage}
            </NotificationsStyled.Title>
            <NotificationsStyled.Time>
              {day} {monthTranslate} {year}р | {hour}
            </NotificationsStyled.Time>
          </NotificationsStyled.WrapperTitle>
        </NotificationsStyled.Info>
      </NotificationsStyled.Wrapper>
      <NotificationsStyled.Message>
        <Text>{/* {details} */}</Text>
      </NotificationsStyled.Message>
    </NotificationsStyled.Container>
  );
};
