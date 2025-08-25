import { useEffect, useState } from "react";
import {
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ArticleType from "../../types/ArticleTypes";
import { getData } from "../../utils/helpers/apiService";
import styles from "./styles";
import ScreenNames from "@/src/navigation/ScreenNames";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { MainStackParamList } from "@/src/navigation/MainStack";

const MainNews = () => {
  const [topNews, setTopNews] = useState<ArticleType[]>([]);

  const { navigate } =
    useNavigation<NavigationProp<MainStackParamList, ScreenNames.HomeScreen>>();

  const getTopNews = async () => {
    try {
      const data = await getData("top-headlines?country=us");
      setTopNews(
        data?.articles
          ?.filter((ar: ArticleType) => ar.urlToImage !== null)
          .splice(0, 15)
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getTopNews();
  }, []);

  const RenderNews = (item: ArticleType) => {
    const goToArticleDetails = (article: ArticleType) => {
      navigate(ScreenNames.ArticleDetails, { article });
    };

    return (
      <TouchableOpacity onPress={() => goToArticleDetails(item)}>
        <ImageBackground
          style={styles.container}
          source={{ uri: item.urlToImage }}
        >
          <View style={styles.whiteCont}>
            <View style={styles.redCont}>
              <Text style={styles.deadlineText}>{item.source.name}</Text>
            </View>
            <Text style={styles.name}>{item.title}</Text>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={topNews}
      renderItem={({ item }) => RenderNews(item)}
      horizontal={true}
      pagingEnabled={false}
      showsHorizontalScrollIndicator={true}
      contentContainerStyle={styles.listContainer}
    />
  );
};

export default MainNews;
