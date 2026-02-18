import { FlatList, Dimensions, View, Platform } from "react-native";
import { BarIndicator } from "react-native-indicators";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetNotifications } from "../../../../redux/expert/expertSlice";
import {
  getNotifications,
  getNotificationsRead,
} from "../../../../redux/expert/expertOperations";
import {
  selectNotifications,
  selectNotificationsIsLoading,
  selectTotalNotifications,
  selectPageNot,
} from "../../../../redux/expert/expertSelectors";
import { usePaginationNotifacitions } from "../../../../helpers/pagination/usePaginationNotifications";
import { Notifications } from "../../../../components/Notifications/Notifications";
import BackButton from "../../../../components/BackButton/BackButton";
import {
  Container,
  Wrapper,
  Header,
  NotFoundView,
  NotFoundTitle,
  NotFoundText,
} from "./NotificationScreen.styled";
import { useTranslation } from "react-i18next";

const { height } = Dimensions.get("screen");

export const NotificationScreen = () => {
  const dispatch = useDispatch();
  const expertNotification = useSelector(selectNotifications);

  const isLoading = useSelector(selectNotificationsIsLoading);
  const total = useSelector(selectTotalNotifications);
  const page = useSelector(selectPageNot);
  const { t } = useTranslation();
  const pagination = usePaginationNotifacitions();

  useEffect(() => {
    dispatch(getNotifications(page));
    dispatch(getNotificationsRead());
  }, [dispatch, page]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fff",
        paddingTop: Platform.OS === "ios" ? 70 : 12,
      }}
    >
      <Container style={{ flex: 1 }}>
        <Header>
          <BackButton
            text={t("notifications")}
            reset={() => dispatch(resetNotifications())}
          />
        </Header>
        <Wrapper>
          {total ? (
            <FlatList
              contentContainerStyle={{
                gap: 20,
                paddingTop: 4,
                paddingBottom: 15,
                paddingHorizontal: height < 749 ? 18 : 24,
                backgroundColor: "#fff",
              }}
              data={expertNotification}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <Notifications show={true} notify={item} />
              )}
              initialNumToRender={10}
              onEndReached={pagination}
              onEndReachedThreshold={0.5}
            />
          ) : (
            <NotFoundView>
              <NotFoundTitle>{t("not_found")}</NotFoundTitle>
              <NotFoundText>{t("you_have_no_notifications_yet")}</NotFoundText>
            </NotFoundView>
          )}
        </Wrapper>
      </Container>
    </View>
  );
};
