import React, { ReactNode } from "react";
import { SafeAreaContainer, InnerContainer } from "./SafeContainer.styles";
type SafeContainerProps = {
  children: ReactNode;
};

export const SafeContainer: React.FC<SafeContainerProps> = ({ children }) => {
  return (
    <SafeAreaContainer>
      <InnerContainer>{children}</InnerContainer>
    </SafeAreaContainer>
  );
};
