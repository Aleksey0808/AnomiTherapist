import { Dimensions } from "react-native";
import { SafeContainer } from "../../../../utils/generalStyles.styled";
import BackButton from "../../../../components/BackButton/BackButton";
import { Container } from "../../../../utils/generalStyles.styled";
import {
  BtnContainer,
  ClockImg,
  AvatarDefault,
  ImgContainer,
  HeaderContainer,
  TextContainer,
  MainContainer,
  PageText,
  Title,
  Text,
  UserName,
} from "./EndSessionScreen.styled";
import {
  ButtonHome,
  ButtonReview,
} from "../../../../components/ReviewButtons/ReviewButtons";
import CLock from "../../../../../assets/images/Clock.png";
import { useTranslation } from "react-i18next";
import User from "../../../../../assets/icons/UserDefault";

export const EndSessionScreen = ({ route, navigation }) => {
  const { user, consultationId } = route.params;
  const { t } = useTranslation();

  return (
    <SafeContainer>
      <BackButton />
      <Container>
        <ImgContainer>
          <ClockImg source={CLock} />
        </ImgContainer>
        <TextContainer>
          <Title>{t("meeting_is_over")}</Title>
          <Text>{t("records_are_saved")}</Text>
        </TextContainer>
        <MainContainer>
          {user.avatar ? (
            <AvatarDefault
              source={{
                uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
              }}
            />
          ) : (
            <User size={140} />
          )}

          <TextContainer>
            <UserName>{user.name}</UserName>
          </TextContainer>
        </MainContainer>
      </Container>
      <BtnContainer>
        <ButtonHome
          onPress={() => navigation.navigate("Home")}
          text={t("back_home")}
        />
        <ButtonReview
          onPress={() =>
            navigation.navigate("Rating", { user, consultationId })
          }
          text={t("leave_a_review")}
        />
      </BtnContainer>
    </SafeContainer>
  );
};
