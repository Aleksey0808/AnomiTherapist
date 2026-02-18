import React from "react";
import {View, Text, SafeAreaView, Image} from "react-native";
import {Container, WelcomeImage} from "./WelcomeScreen.styled";

export const WelcomeScreen = () => {
  return (
    <Container>
      <WelcomeImage source={require('../../../../../assets/images/welcomeHome.png')} />
    </Container>
  )
}
