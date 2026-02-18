import { useTranslation } from "react-i18next";
import React from "react";
import { Image } from "react-native";
import {
  ModalView,
  ModalDescription,
  ModalTitle,
  ButtonView,
  ModalBox,
  CalendarButtonView,
  CalendarModalText,
} from "./Modal.styled";
import { Button } from "../Button/Button";
import Modal from "react-native-modal";
import { colors } from "../../utils/colors";
import CloseSquere from "../../../assets/icons/CloseSquere";
import InfoCircle from "../../../assets/icons/InfoCircle";

export const ReviewModal = ({ isVisible, onClose, onPress }) => {
  const { t } = useTranslation();
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <ModalView>
        <Image source={require("../../../assets/images/reviewModal.png")} />
        <ModalTitle>{t("review_was_send")}</ModalTitle>
        <ModalDescription>{t("review_send_text")}</ModalDescription>
        <Button text={t("back_home")} onPress={onPress} />
      </ModalView>
    </Modal>
  );
};

export const ApproveModal = ({ isVisible, onClose, onPress }) => {
  const { t } = useTranslation();
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <ModalView>
        <Image source={require("../../../assets/images/reviewModal.png")} />
        <ModalTitle>{t("approve")}</ModalTitle>
        <ModalDescription>{t("want_confirm_consultation")}</ModalDescription>
        <ButtonView>
          <Button text={t("yes")} onPress={onPress} />
          <Button
            bg={colors.buttons.btnRed}
            border={"#fff"}
            text={t("no")}
            onPress={onClose}
          />
        </ButtonView>
      </ModalView>
    </Modal>
  );
};

export const CalendarModal = ({
  isVisible,
  onClose,
  onComplaint,
  onDismiss,
}) => {
  const { t } = useTranslation();
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      backdropColor={"transparent"}
      swipeDirection={"right"}
    >
      <ModalBox>
        <CalendarButtonView
          style={{
            borderBottomWidth: 1,
            borderBottomColor: colors.grayScale.gray200,
          }}
          onPress={onComplaint}
        >
          <InfoCircle />
          <CalendarModalText>{t("to_complain")}</CalendarModalText>
        </CalendarButtonView>
        <CalendarButtonView onPress={onDismiss}>
          <CloseSquere />
          <CalendarModalText>{t("dismiss")}</CalendarModalText>
        </CalendarButtonView>
      </ModalBox>
    </Modal>
  );
};

export const ChangePasswordModal = ({ isVisible, onClose, onPress }) => {
  const { t } = useTranslation();
  return (
    <Modal isVisible={isVisible}>
      <ModalView>
        <Image source={require("../../../assets/images/verify-modal.png")} />
        <ModalTitle>{t("congratulations")}</ModalTitle>
        <ModalDescription>
          {t("password_updated")}
        </ModalDescription>
        <Button text={t("back_to_main_screen")} onPress={onPress}/>
      </ModalView>
    </Modal>
  );
};
