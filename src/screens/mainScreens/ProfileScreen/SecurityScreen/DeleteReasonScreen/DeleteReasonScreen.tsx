import React, { useState } from "react";
import {
  SafeContainer,
  AnotherContainer,
} from "../../../../../utils/generalStyles.styled";
import { Title, TextOfReason } from "../SecurityScreen.styled";
import { Input } from "./DeleteReasonScreen.styled";
import BackButton from "../../../../../components/BackButton/BackButton";
import { RadioButton } from "../../../../../components/RadioButton/RadioButton";
import { Button } from "../../../../../components/Button/Button";
import { ROUTES } from "../../../../../navigation/routes";
import { RootStackParamList } from "../../../../../navigation/stackProps";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { useTranslation } from "react-i18next";
import {
  View,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { colors } from "../../../../../utils/colors";

interface isLikedType {
  id: number;
  value: boolean;
  name: string;
  selected: boolean;
}

type Props = StackScreenProps<RootStackParamList, ROUTES.DELETE_REASON>;

export const DeleteReasonScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();
  const [value, onChangeText] = useState("");
  const [reason, setReason] = useState("");
  const [isLiked, setIsLiked] = useState<isLikedType[]>([
    { id: 1, value: false, name: t("dissatified_service"), selected: false },
    { id: 2, value: false, name: t("motivation_or_interes"), selected: false },
    { id: 3, value: false, name: t("problems_with_security"), selected: false },
    { id: 4, value: false, name: t("others"), selected: false },
  ]);

  const onRadioBtnClick = (item: isLikedType) => {
    let updatedState = isLiked.map((isLikedItem) =>
      isLikedItem.id === item.id
        ? { ...isLikedItem, selected: true }
        : { ...isLikedItem, selected: false }
    );
    setIsLiked(updatedState);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeContainer>
          <AnotherContainer>
            <BackButton text={t("question_about_deleting_of_account")} />
            <Title>{t("choose_reason")}</Title>
            <View style={{ paddingHorizontal: 24 }}>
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
                  placeholder={t("state_your_reason")}
                  placeholderTextColor={colors.grayScale.gray500}
                  style={{ textAlignVertical: "top", marginBottom: 30 }}
                />
              )}
            </View>
          </AnotherContainer>
          <View style={{ paddingHorizontal: 24, flex: 1 }}>
            <Button
              text={t("next")}
              bg={"#429DF0"}
              disabled={reason ? false : true}
              onPress={() =>
                reason === t("others")
                  ? navigation.navigate(ROUTES.ENTER_PASSWORD, { value })
                  : navigation.navigate(ROUTES.ENTER_PASSWORD, { reason })
              }
            />
          </View>
        </SafeContainer>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
