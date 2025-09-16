import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,   
    flexDirection: "row",
    height: 44,
    marginBottom: 8
  },
  text: {    
    flex: 1,
    color: "#262626",
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 19.6,
    backgroundColor: "#F2F2F2",
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    paddingLeft: 12,
    textAlignVertical: "center"
  },
  button: {
    width: 44,
    borderTopRightRadius: 5,
    borderBottomEndRadius: 5,
    backgroundColor: "#E23C44",
    justifyContent: "center",
    alignItems: "center"
  }
})