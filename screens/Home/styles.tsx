import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7A4A9E",
    padding: 24,
  },
  title: {
    marginTop: 54,
    fontSize: 24,
    fontWeight: 700,
    lineHeight: 28.8,
    color: "#F2F2F2"
  },
  textHeader: {
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 19.2,
    color: "#F2F2F2"
  },
  subTitle: {
    marginTop: 34,
    fontSize: 20,
    fontWeight: 700,
    lineHeight: 24,
    color: "#F2F2F2"
  },
  flatList: {
    marginTop: 16,
    flex: 1,
    gap: 8,
    
  },
  textEmptyList: {
    color: "#F2F2F2",
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 19.2,
    textAlign: "center"
  }
})