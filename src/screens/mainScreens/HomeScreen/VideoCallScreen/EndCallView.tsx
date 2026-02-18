import React, { FC, useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  Text,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import BackButton from "../../../../components/BackButton/BackButton.js";
import { Button } from "../../../../components/Button/Button.js";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp, StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "../../../../navigation/stackProps";
import { ROUTES } from "../../../../navigation/routes";
import { colors } from "../../../../utils/colors.jsx";
import { Consultation } from "../../../../types/consultation/Consultation.js";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../redux/store.js";
import { consultationFail } from "../../../../redux/expert/expertOperations.js";

const { height } = Dimensions.get("screen");

type EndCallView = {
  consultation: any; // TODO: add type
  timer: number;
  onPress(): void;
};

export const EndCallView: React.FC<EndCallView> = (props) => {
  const { consultation, timer, onPress } = props;
  console.log("PROPS", props);
  const { user } = consultation;
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <View>
        <BackButton />
        {timer < 50 ? (
          <ReturnToCall consultation={consultation} backToMeeting={onPress} />
        ) : (
          <FinishCall consultation={consultation} />
        )}
      </View>
    </ScrollView>
  );
};
type ReturnToCallType = {
  consultation: Consultation;
  backToMeeting(): void;
};
const ReturnToCall: FC<ReturnToCallType> = ({
  consultation,
  backToMeeting,
}) => {
  const { t } = useTranslation();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { user } = consultation;
  const dispatch = useDispatch<AppDispatch>();

  return (
    <View>
      <View>
        <Image
          source={require("../../../../../assets/images/attention.png")}
          style={styles.icon}
          resizeMode="contain"
        />
        <Text style={styles.title}>{t("something_goes_wrong")}</Text>
        <Text style={styles.subTitle}>{t("back_to_meeting_text")}</Text>
      </View>
      <View style={styles.divider} />
      <SpecialistBlock user={user} />
      <View style={styles.returnToCallButtonsBlock}>
        <Pressable
          style={[
            styles.button,
            {
              backgroundColor: colors.buttons.btnBlue,
            },
          ]}
          onPress={() => {
            backToMeeting();
          }}
        >
          <Text style={[styles.buttonText, { color: colors.main.primary100 }]}>
            {t("back_to_meeting")}
          </Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => {
            navigation.navigate(ROUTES.HOME);
          }}
        >
          <Text style={styles.buttonText}>{t("back_to_main_screen")}</Text>
        </Pressable>
        <Pressable
          style={styles.buttonTransparent}
          onPress={() => {
            navigation.navigate(ROUTES.COMPLAINT, {
              consultationId: consultation._id,
            });
            dispatch(consultationFail(consultation._id));
          }}
        >
          <Text style={styles.buttonTransparentText}>{t("complain")}</Text>
        </Pressable>
      </View>
    </View>
  );
};

type FinishCallType = {
  consultation: Consultation;
};
const FinishCall: FC<FinishCallType> = ({ consultation }) => {
  const { user } = consultation;

  const { t } = useTranslation();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <View>
      <View>
        <Image
          source={require("../../../../../assets/images/Clock.png")}
          style={styles.icon}
          resizeMode="contain"
        />
        <Text style={styles.title}>{t("meeting_is_over")}</Text>
        <Text style={styles.subTitle}>{t("records_are_saved")}</Text>
      </View>
      <View style={styles.divider} />
      <SpecialistBlock user={user} />
      <View style={styles.divider} />
      <View style={styles.buttonBlock}>
        <Pressable
          style={[
            styles.button,
            {
              backgroundColor: colors.buttons.btnBlue,
            },
          ]}
          onPress={() => {
            navigation.navigate(ROUTES.RATING, {
              user: consultation.user,
              consultationId: consultation._id,
            });
          }}
        >
          <Text style={[styles.buttonText, { color: colors.main.primary100 }]}>
            {t("leave_a_review")}
          </Text>
        </Pressable>
        <Pressable
          style={styles.button}
          onPress={() => {
            navigation.navigate(ROUTES.HOME);
          }}
        >
          <Text style={styles.buttonText}>{t("back_to_main_screen")}</Text>
        </Pressable>
      </View>
    </View>
  );
};

type SpecialistBlockType = {
  user: Consultation["user"];
};
const SpecialistBlock: FC<SpecialistBlockType> = ({ user }) => {
  const { t } = useTranslation();

  return (
    <View style={{ alignItems: "center" }}>
      <Image
        style={styles.avatar}
        source={{
          uri: `https://anomi.fra1.digitaloceanspaces.com/user-avatars/${user.avatar}`,
        }}
      />
      <Text style={styles.expertName}>{user.name}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 100,
    backgroundColor: "#fff",
    justifyContent: "space-between",
    minHeight: height,
  },
  backText: {
    textAlign: "center",
    marginBottom: 24,
    fontSize: 20,
  },
  icon: {
    width: 156,
    height: 150,
    marginBottom: 12,
    alignSelf: "center",
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 10,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 16,
    color: "#212121",
    marginBottom: 10,
    textAlign: "center",
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    height: 200,
    width: 200,
    borderRadius: 200,
    marginBottom: 8,
  },
  expertName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#212121",
    marginBottom: 10,
    textAlign: "center",
  },
  expertSpecialization: {
    fontSize: 18,
    fontWeight: "500",
    color: "#212121",
    marginBottom: 10,
    textAlign: "center",
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: "#eeeeee",
    marginTop: 12,
    marginBottom: 16,
  },
  buttonBlock: {
    // flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 12,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    backgroundColor: colors.main.primary100,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    height: 58,
  },
  buttonText: {
    color: colors.buttons.btnBlue,
    fontSize: 16,
    fontWeight: "bold",

    textAlign: "center",
  },
  buttonTransparent: {
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    height: 38,
  },
  buttonTransparentText: {
    fontSize: 16,
    fontFamily: "Roboto-Medium",
    color: colors.grayScale.gray600,
  },
  returnToCallButtonsBlock: {
    marginTop: 32,
    gap: 16,
  },
});
