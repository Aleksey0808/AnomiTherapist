import React, { useState } from "react";
import { TouchableOpacity } from "react-native";
import { useDispatch } from "react-redux";
import { sendRate } from "../../../../redux/expert/expertOperations";
import { Container } from "../../../../utils/generalStyles.styled";
import {
  Avatar,
  AvatarDefaultBox,
  Title,
  StarsContainer,
  Star,
  Line,
  BtnContainer,
} from "./LeaveRatingScreen.styled";
import MyHeader from "../../../../components/MyHeader/MyHeader";
import {
  ButtonComplain,
  ButtonHome,
  ButtonReview,
} from "../../../../components/ReviewButtons/ReviewButtons";
import { ReviewModal } from "../../../../components/Modal/Modal";
import { showToast } from "../../../../helpers/toast/showToast";
import { useTranslation } from "react-i18next";
import { SafeContainer } from "../../../../components/SafeContainer/SafeContainer.tsx";
import User from "../../../../../assets/icons/UserDefault";

export const LeaveRatingScreen = ({ route, navigation }) => {
  const { user, consultationId } = route.params;
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const starRatingOptions = [1, 2, 3, 4, 5];
  const [pressed, setPressed] = useState(true);
  const [starRating, setStarRating] = useState(null);

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <SafeContainer>
      <MyHeader backButton title={t("leave_a_rating")} />
      <Container>
        {user.avatar ? (
          <Avatar
            source={{
              uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
            }}
          />
        ) : (
          <AvatarDefaultBox>
            <User size={140} />
          </AvatarDefaultBox>
        )}
        <Title>
          {t("what_was_your_experiense")}
          {user.name}
        </Title>
        <StarsContainer>
          {starRatingOptions.map((item) => (
            <TouchableOpacity key={item} onPress={() => setStarRating(item)}>
              <Star
                source={
                  starRating && starRating >= item
                    ? require("../../../../../assets/images/PluggedStar.png")
                    : require("../../../../../assets/images/UnpluggedStar.png")
                }
              />
            </TouchableOpacity>
          ))}
        </StarsContainer>
        <Line />
      </Container>
      <ButtonComplain
        text={t("to_complain")}
        onPress={() => navigation.navigate("Complaint", { consultationId })}
      />
      <BtnContainer>
        <ButtonHome
          padding={route.name === "Rating" && true}
          text={t("decline")}
          onPress={() => navigation.navigate("EndSession", { user })}
        />
        <ButtonReview
          onPress={() =>
            starRating
              ? dispatch(sendRate({ starRating, consultationId })) &
                setModalVisible(true)
              : showToast(
                  "err",
                  `${t("common_error")}`,
                  t("please_fill_the_rating")
                )
          }
          padding={route.name === "Rating" && true}
          text={t("send")}
        />
      </BtnContainer>
      <ReviewModal
        isVisible={modalVisible}
        onClose={closeModal}
        onPress={() => navigation.navigate("Home")}
      />
    </SafeContainer>
  );
};
