import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable
} from "react-native";

import CategoryCard from "../components/CategoryCard";
import MealCard from "../components/MealCard";
import { getCategories, getMealsByCategory } from "../api/mealApi";
import { colors } from "../styles/colors";

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Beef");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      setLoading(true);

      const categoriesData = await getCategories();
      setCategories(categoriesData);

      const mealsData = await getMealsByCategory("Beef");
      setMeals(mealsData);
    } catch (error) {
      console.log("Erreur lors du chargement :", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCategoryPress(categoryName) {
    try {
      setSelectedCategory(categoryName);
      setLoading(true);

      const mealsData = await getMealsByCategory(categoryName);
      setMeals(mealsData);
    } catch (error) {
      console.log("Erreur lors du filtrage :", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading && categories.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading ...</Text>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Recipe App</Text>
          <Text style={styles.subtitle}>Find your favorite meal</Text>
        </View>

        <Pressable
          style={styles.searchButton}
          onPress={() => navigation.navigate("Search")}
        >
          <Text style={styles.searchText}>Search</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item.idCategory}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            selected={selectedCategory === item.strCategory}
            onPress={() => handleCategoryPress(item.strCategory)}
          />
        )}
      />

      <Text style={styles.sectionTitle}>
        Meals - {selectedCategory}
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : (
        <View style={styles.mealsGrid}>
          {meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              onPress={() =>
                navigation.navigate("Details", {
                  mealName: meal.strMeal
                })
              }
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 45,
    backgroundColor: colors.white
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white
  },
  loadingText: {
    marginBottom: 20,
    fontSize: 16,
    color: colors.black
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.black
  },
  subtitle: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 4
  },
  searchButton: {
    backgroundColor: colors.lightGray,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20
  },
  searchText: {
    color: colors.black,
    fontWeight: "700"
  },
  categoriesList: {
    marginTop: 10,
    paddingRight: 16
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 22,
    marginBottom: 15,
    color: colors.black
  },
  mealsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 25
  }
});
