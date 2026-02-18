import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { View, StyleSheet } from "react-native";
import { TabBarButton } from "./TabBarButton/TabBarButton";
import PortfolioFocused from "../../../assets/icons/PortfolioFocused";
import Portfolio from "../../../assets/icons/Portfolio";
import { colors } from "../../utils/colors";
import Home from "../../../assets/icons/Home";
import MyVisits from "../../../assets/icons/MyVisits";
import HomeFocused from "../../../assets/icons/HomeFocused";
import MyVisitsFocused from "../../../assets/icons/MyVisitsFocused";
import Calendar from "../../../assets/icons/Calendar";
import CalendarFocused from "../../../assets/icons/CalendarFocused";

const TAB_BAR_ICONS = {
  Home: <Home />,
  Calendar: <Calendar />,
  Visits: <MyVisits />,
  Profile: <Portfolio />,
};
const TAB_BAR_ICONS_ACTIVE = {
  Home: <HomeFocused />,
  Calendar: <CalendarFocused />,
  Visits: <MyVisitsFocused />,
  Profile: <PortfolioFocused />,
};

export const TabBar = (props: BottomTabBarProps) => {
  const { state, descriptors, navigation } = props;
  const renderButtons = () => {
    console.log("props", props);

    return state.routes.map((route, index) => {
      const { name, key } = route;
      const { options } = descriptors[key];
      const isActive = state.index === index;
      //@ts-ignore
      const icon = TAB_BAR_ICONS[name];
      //@ts-ignore
      const iconActive = TAB_BAR_ICONS_ACTIVE[name];

      const onPress = () => {
        navigation.navigate(name);
      };

      return (
        <TabBarButton
          key={key}
          routeName={name}
          icon={isActive ? iconActive : icon}
          isActive={isActive}
          activeColor={colors.main.primary500}
          accessibilityLabel={options.tabBarAccessibilityLabel}
          testId={options.tabBarTestID}
          onPress={onPress}
        />
      );
    });
  };

  return <View style={styles.tabBar}>{renderButtons()}</View>;
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    height: 80,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderStyle: "solid",
    borderTopWidth: 1,
    borderTopColor: colors.others.white,
    justifyContent: "space-between",
    backgroundColor: colors.others.white,
  },
});
