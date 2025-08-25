import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  listContainer: {
    marginTop: 20,
  },

  container: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
    maxWidth: 300,
    minWidth: 300,
  },

  whiteCont: {
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    padding: 10,
    marginTop: 100,
    marginBottom: 20,
    marginHorizontal: 20,
    resizeMode: "cover",
    borderRadius: 10,
  },

  redCont: {
    backgroundColor: "rgb(255, 0, 0)",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  deadlineText: {
    color: "white",
    fontWeight: 700,
    fontSize: 12,
  },

  name: {
    color: "black",
    marginTop: 10,
  },
});

export default styles;
