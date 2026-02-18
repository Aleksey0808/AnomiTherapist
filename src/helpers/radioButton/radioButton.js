import { View, TouchableOpacity } from "react-native";
import { ReasonContainer, RadioBtn, RadioBtnIcon} from "./radioButton.styled";

export const RadioButton = ({ onPress, selected, children }) => {
    return (
      <ReasonContainer>
        <RadioBtn onPress={onPress}>
          {selected ? <RadioBtnIcon /> : null}
        </RadioBtn>
        <TouchableOpacity 
        onPress={onPress}
        activeOpacity={1}
        >
          {children}
        </TouchableOpacity>
      </ReasonContainer>
    );
  };