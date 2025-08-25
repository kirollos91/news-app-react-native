import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { MainStackParamList } from "@/src/navigation/MainStack";
import ScreenNames from "@/src/navigation/ScreenNames";
import styles from "./styles";

const ArticleDetails = () => {
  const { goBack } = useNavigation();
  const { params } =
    useRoute<RouteProp<MainStackParamList, ScreenNames.ArticleDetails>>();
  const { article } = params ?? {};
  const { title, description, source, urlToImage } = article ?? {};
  return (
    <View style={{ width: "100%", height: "100%" }}>
      <ScrollView style={[styles.container]}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => goBack()}>
            <Text style={styles.goBackText}>Go Back</Text>
          </TouchableOpacity>
        </View>
        <Image source={{ uri: urlToImage }} style={styles.coverImg} />
        <View style={styles.dataContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.desc}>{description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default ArticleDetails;
