import React from "react";
import { ScrollView, View } from "react-native";
import Header from "../../components/Header/Header";
import MainNews from "../../components/MainNews/MainNews";
import TopNews from "../../components/TopNews/TopNews";

const HomeScreen = (): React.JSX.Element => {
  return (
    <View style={{ width: "100%", height: "100%" }}>
      <Header />
      <ScrollView>
        <MainNews />
        <TopNews />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
