import styled from "styled-components/native";
import { colors } from "../../utils/colors";
import { Dimensions } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
const { height, width } = Dimensions.get("screen");

export const Container = styled.View`
    height: ${height < 650 ? "50px" : Platform.OS === "ios" ? "60px" : "85px"};
    /* paddingHorizontal: 10, */
    width: ${hp("45")}px;
    flex-direction: row;
    align-items: center;
    border-left-width: 10px;
    border-radius: 10px;
    background-color: ${colors.others.white};
`;

export const Wrapper = styled.View`
    margin-left: ${width < 650 ? "20px" : Platform.OS === "ios" ? "30px" : "25px"};
    font-family: Roboto-Medium;
    color: ${colors.grayScale.gray900};
`;

export const Title = styled.Text`
    font-family: Roboto-Bold;
    font-size: ${hp("2.2%")}px;
    color: ${colors.grayScale.gray900};
`;

export const Text1 = styled.Text`
  font-family: Roboto-Medium;
    font-size: ${hp("2%")}px;
    color: ${colors.grayScale.gray900};
`;
