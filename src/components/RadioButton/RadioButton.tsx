import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ReasonContainer, RadioBtn, RadioBtnIcon } from "./RadioButton.styled";

interface Props {
  onPress: () => void;
  selected: boolean;
  children: React.ReactNode; // This can be any React component or a string or a number.
}
export const RadioButton = ({ onPress, selected, children }: Props) => {
  return (
    <ReasonContainer>
      <RadioBtn onPress={onPress}>
        {selected ? <RadioBtnIcon /> : null}
      </RadioBtn>
      <TouchableOpacity onPress={onPress} activeOpacity={1}>
        {children}
      </TouchableOpacity>
    </ReasonContainer>
  );
};
