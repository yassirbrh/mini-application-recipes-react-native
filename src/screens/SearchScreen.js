import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

import MealCard from "../components/MealCard";
import { searchMealByName } from "../api/mealApi";
import { colors } from "../styles/colors";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSearch() {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setSearched(true);

      const result = await searchMealByName(query.trim());
      setMeals(result);
    } catch (error) {
      console.log("Erreur recherche :", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>‹ Go back</Text>
      </Pressable>

      <Text style={styles.title}>Search meal</Text>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Ex: Arrabiata, Chicken..."
          value={query}
          onChangeText={setQuery}
          style={styles.input}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />

        <Pressable style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>

      {loading && <ActivityIndicator size="large" color={colors.primary} />}

      {!loading && searched && meals.length === 0 && (
        <Text style={styles.empty}>No meal found.</Text>
      )}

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
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: colors.lightGray,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    marginBottom: 25
  },
  backText: {
    fontWeight: "bold",
    color: colors.black,
    fontSize: 16
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 15
  },
  searchBox: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20
  },
  input: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingHorizontal: 18,
    justifyContent: "center"
  },
  buttonText: {
    color: colors.white,
    fontWeight: "bold"
  },
  empty: {
    textAlign: "center",
    color: colors.gray,
    marginTop: 20
  },
  mealsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 25
  }
});
