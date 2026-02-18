import { Modal, TouchableWithoutFeedback } from "react-native";
import { BackDrop, ModalContainer } from "./MainModal.styled";

export const MainModal = ({ modalVisible, showModal, position, children }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      statusBarTranslucent={true}
      visible={modalVisible}
      onRequestClose={() => {
        showModal(false);
      }}
    >
      <BackDrop onPress={() => showModal(false)} activeOpacity={0} position={position}>
        <TouchableWithoutFeedback>
          <ModalContainer position={position}>{children}</ModalContainer>
        </TouchableWithoutFeedback>
      </BackDrop>
    </Modal>
  );
};
