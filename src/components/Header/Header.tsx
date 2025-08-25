import { View, Text, Image } from "react-native";
import styles from "./styles";

const Header = () => {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.freepik.com/512/11507/11507579.png",
        }}
        style={styles.img}
      />
      <Text style={styles.title}>kirollos News</Text>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/12891/12891962.png",
        }}
        style={styles.img}
      />
    </View>
  );
};

export default Header;
