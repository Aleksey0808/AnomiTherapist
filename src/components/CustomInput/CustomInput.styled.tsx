import { StyleSheet } from "react-native";
import { colors } from "../../utils/colors";

export const styles = StyleSheet.create({


  input: {
    position: "relative",
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginVertical: 24,
    height: 56,
    fontFamily: "Roboto-Medium",
    fontWeight: "400",
    fontSize: 14,
    letterSpacing: 0.2,

    borderRadius: 16,
    borderWidth: 1, 
    borderColor:  "transparent",
    color: colors.grayScale.gray900,
    backgroundColor: colors.grayScale.gray100,
  },
  active: {
    position: "relative",
    paddingHorizontal: 20,
    paddingVertical: 18,
    marginVertical: 24,
    height: 56,
    fontFamily: "Roboto-Medium",
    fontWeight: "600",
    fontSize: 14,
    letterSpacing: 0.2,
    lineHeight: 19.6,
    color: "#212121",
  
    borderRadius: 16,
    borderWidth: 1, 
    borderColor:colors.buttons.btnBlue,
    backgroundColor:colors.transparent.trBlue,
  },

  results: {
    width: "100%",
    display:"flex",
    gap: 16,
    padding: 20,
    borderRadius: 16,
    marginTop: -15,
    lineHeight: 19.6,
    backgroundColor: "#FFFFFF",

    shadowColor: "#04060F",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14, 
    shadowRadius: 4,
    elevation: 3,
    marginBottom:10,
    zIndex: 9999,
  },
  resultWrapper: {
    display: "flex",
    gap: 16,
    paddingBottom: 16,
  },

  resultItem: {
    width: "100%",
    fontFamily: "Roboto-Medium",
    fontWeight: "600",
    fontSize: 14,
    letterSpacing: 0.2,
    lineHeight: 19.6,
    color: "#212121",
  },

  line: {
    height: 1,
    backgroundColor: '#EEEEEE',
    width: '100%',
  },
});