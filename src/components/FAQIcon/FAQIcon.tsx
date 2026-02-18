import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { SocialName } from "../../screens/mainScreens/ProfileScreen/HelpCenterScreen/HelpCenterScreen.styled";
import Point from "../../../assets/icons/Point";

const FAQItem = ({ id, title, description, isActive, onPress }: any) => {
  return (
    <View
      style={[
        styles.container,
        {
          borderBottomWidth: isActive ? 1 : 0,
          borderBottomColor: isActive ? "#EEEEEE" : "transparent",
        },
      ]}
    >
      <TouchableOpacity onPress={onPress} style={
          styles.header}>
        <SocialName style={styles.title}>{title}</SocialName>
        <Point />
      </TouchableOpacity>
      {isActive && (
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "white",
    alignItems: "center",
    borderRadius: 16,
    gap: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
    marginBottom: 24,
    paddingVertical: 24,
    paddingHorizontal: 24,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
    flex: 1, 
  },

  descriptionContainer: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 16,
  },

  descriptionText: {
    display: "flex",
    flexDirection: "column",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    fontFamily: "Roboto",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 19.6,
    letterSpacing: 0.2,
    textAlign: "left",
  },
});

export default FAQItem;
