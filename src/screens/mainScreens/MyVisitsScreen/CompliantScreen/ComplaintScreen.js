import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { sendComplain } from "../../../../redux/expert/expertOperations";
import { Title } from "./ComplaintScreen.styled";
import MyHeader from "../../../../components/MyHeader/MyHeader";
import { RadioButton } from "../../../../helpers/radioButton/radioButton";
import { Button } from "../../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import {
  TextOfReason,
  Input,
} from "../../HomeScreen/CancelVisitScreen/CancelVisitScreen.styled";
import { SafeContainer } from "../../../../components/SafeContainer/SafeContainer.tsx";

export const ComplaintScreen = ({ route }) => {
  const { consultationId } = route.params;
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [value, onChangeText] = useState("");
  const [reason, setReason] = useState("");
  const [isLiked, setIsLiked] = useState([
    { id: 1, value: true, name: t("complain_items.not_correct_requests_and_requirements"), selected: false },
    { id: 2, value: false, name: t("complain_items.often_rescheduling_of_meets"), selected: false },
    { id: 3, value: false, name: t("complain_items.often_late_on_meeting"), selected: false },
    { id: 4, value: false, name: t("complain_items.disrespect_and_rudeness"), selected: false },
    { id: 5, value: false, name: t("others"), selected: false },
  ]);

  const onRadioBtnClick = (item) => {
    let updatedState = isLiked.map((isLikedItem) =>
      isLikedItem.id === item.id
        ? { ...isLikedItem, selected: true }
        : { ...isLikedItem, selected: false }
    );
    setIsLiked(updatedState);
  };

  const onClick = (params) => {
    dispatch(sendComplain(params));
  };

  return (
    <SafeContainer>
      <MyHeader backButton title={t("to_complain")} />
      <Title>{t("what_you_not_like")}</Title>
      {isLiked.map((item) => (
        <RadioButton
          onPress={() => {
            onRadioBtnClick(item);
            setReason(item.name);
          }}
          selected={item.selected}
          key={item.id}
        >
          <TextOfReason>{item.name}</TextOfReason>
        </RadioButton>
      ))}
      {reason === t("others") && (
        <Input
          multiline
          rows={7}
          numberOfLines={7}
          maxLength={80}
          onChangeText={(text) => onChangeText(text)}
          value={value}
          placeholder={t("describe_your_complain")}
          placeholderTextColor={colors.grayScale.gray500}
          style={{ textAlignVertical: "top" }}
        />
      )}
      <Button
        text={t("to_complain")}
        onPress={() =>
          reason === "Інші"
            ? onClick({ consultationId, value })
            : onClick({ consultationId, reason })
        }
      />
    </SafeContainer>
  );
};
