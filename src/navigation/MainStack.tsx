import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import ArticleDetails from "../screens/ArticleDetails/ArticleDetails";
import HomeScreen from "../screens/HomeScreen/HomeScreen";
import ScreenNames from "./ScreenNames";
import ArticleType from "../types/ArticleTypes";

const Stack = createNativeStackNavigator<MainStackParamList>();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerTransparent: true,
        title: "",
        headerBackButtonMenuEnabled: true,
        headerBackButtonDisplayMode: "default",
      }}
    >
      <Stack.Screen name={ScreenNames.HomeScreen} component={HomeScreen} />
      <Stack.Screen
        name={ScreenNames.ArticleDetails}
        component={ArticleDetails}
      />
    </Stack.Navigator>
  );
};

export type MainStackParamList = {
  [ScreenNames.HomeScreen]: undefined;
  [ScreenNames.ArticleDetails]: { article: ArticleType };
};

export default MainStack;
