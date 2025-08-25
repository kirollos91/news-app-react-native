import { useEffect, useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import ArticleType from "../../types/ArticleTypes";
import { getData } from "../../utils/helpers/apiService";
import styles from "./styles";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { MainStackParamList } from "@/src/navigation/MainStack";
import ScreenNames from "@/src/navigation/ScreenNames";

const TopNews = () => {
  const [articles, setArticles] = useState<ArticleType[]>([]);
  const { navigate } =
    useNavigation<
      NavigationProp<MainStackParamList, ScreenNames.ArticleDetails>
    >();

  useEffect(() => {
    const getTopNews = async () => {
      try {
        const data = await getData("everything?q=egypt");
        setArticles(
          data.articles
            .filter((ar: ArticleType) => ar.urlToImage !== null)
            .splice(0, 10)
        );
      } catch (error) {
        console.error(error);
      }
    };
    getTopNews();
  }, []);

  function goToArticleDetails(article: ArticleType) {
    navigate(ScreenNames.ArticleDetails, { article });
  }

  function renderItem(item: ArticleType) {
    return (
      <TouchableOpacity
        onPress={() => goToArticleDetails(item)}
        style={styles.cardContainer}
      >
        <Image
          style={styles.cardArticleImage}
          source={{ uri: item?.urlToImage }}
        />
        <Text style={styles.cardArticleName}>{item.title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Top News</Text>

      {articles.length > 0 && (
        <View style={styles.listContainer}>
          <FlatList
            data={articles}
            renderItem={({ item }) => renderItem(item)}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
          />
        </View>
      )}
    </View>
  );
};
export default TopNews;
