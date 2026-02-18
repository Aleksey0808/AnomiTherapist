import React, { ReactNode } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { colors } from "../../../utils/colors";

interface Props {
  routeName: string;
  icon: ReactNode;
  activeColor: string;
  isActive?: boolean;
  accessibilityLabel?: string;
  testId?: string;
  onPress(): void;
}

export const TabBarButton: React.FC<Props> = (props) => {
  const {
    isActive,
    routeName,
    icon,
    activeColor,
    accessibilityLabel,
    testId,
    onPress,
  } = props;

  const { t } = useTranslation();
  const buttonStyles = [styles.button, isActive && styles.active];

  const textStyles = [
    styles.text,
    isActive && styles.activeText,
    {
      color: isActive ? activeColor : colors.grayScale.gray500,
    },
  ];

  const handlePress = () => {
    onPress();
  };

  return (
    <TouchableWithoutFeedback
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testId}
      onPress={handlePress}
    >
      <View style={buttonStyles}>
        <View>{icon}</View>
        <Text style={textStyles}>{t(`route_${routeName.toLowerCase()}`)}</Text>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    flexWrap: "nowrap",
  },
  active: {
    opacity: 1,
  },
  text: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: "normal",
    textTransform: "none",
    color: colors.grayScale.gray500,
  },
  activeText: {
    fontWeight: "bold",
  },
});
