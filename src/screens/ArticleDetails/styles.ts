import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    backgroundColor: "gold",
    alignSelf: "flex-start",
    padding: 10,
    borderRadius: 10,
  },
  goBackText: {
    color: "#333",
  },
  coverImg: {
    height: 300,
    width: "100%",
    resizeMode: "stretch",
    marginBottom: 20,
  },
  dataContainer: {
    paddingHorizontal: 16,
  },
  title: {
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 10,
  },
  desc: {},
});

export default styles;
