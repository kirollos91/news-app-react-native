import MainStack from "./src/navigation/MainStack";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, SafeAreaView, useWindowDimensions } from "react-native";

const App = () => {
  const { width } = useWindowDimensions();
  return (
    <SafeAreaView style={{ width, height: "100%" }}>
      <NavigationContainer>
        <StatusBar
          barStyle={"light-content"}
          backgroundColor="gray"
          showHideTransition={"slide"}
        />
        <MainStack />
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default App;
