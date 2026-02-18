import { PrimaryButton, PrimaryButtonText } from "./Button.styled";

export const Button = ({ text, bg, border, color, onPress, disabled }) => {
  return (
    <PrimaryButton
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      bg={bg}
      border={border}
    >
      <PrimaryButtonText color={color}>{text}</PrimaryButtonText>
    </PrimaryButton>
  );
};
