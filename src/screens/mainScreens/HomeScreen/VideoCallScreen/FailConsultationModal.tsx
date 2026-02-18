import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Modal from "react-native-modal";
import { Button } from "../../../../components/Button/Button.js";
import { colors } from "../../../../utils/colors.jsx";
import { useTranslation } from "react-i18next";

export const FailConsultationModal = ({ isVisible, onClose, onPress }) => {
  const { t } = useTranslation();
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <View style={styles.modalContent}>
        <Text style={styles.text}>{t("end_consultation_text")} </Text>
        <Pressable style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>{t("end_consultation")}</Text>
        </Pressable>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    paddingVertical: 32,
    borderRadius: 20,
    alignItems: "center",
  },
  text: {
    marginBottom: 32,
    fontSize: 18,
    textAlign: "center",
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 32,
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
});
