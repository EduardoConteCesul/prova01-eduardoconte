import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {    
    height: 54,
    marginTop: 25,
    flexDirection: "row",
  },
  input: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    paddingLeft: 16,
    fontWeight: 400,
    color: "#808080",
    lineHeight: 19.2
  },
  button: {
    width: 51,
    backgroundColor: "#31C667",
    borderTopRightRadius: 5,
    borderBottomEndRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  }
})