import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

import { searchMealByName } from "../api/mealApi";
import { colors } from "../styles/colors";

function getIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        ingredient,
        measure
      });
    }
  }

  return ingredients;
}

function getInstructionSteps(instructions) {
  if (!instructions) return [];

  return instructions
    .split(".")
    .map((step) => step.trim())
    .filter((step) => step.length > 0);
}

export default function DetailsScreen({ route, navigation }) {
  const { mealName } = route.params;

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMealDetails();
  }, []);

  async function loadMealDetails() {
    try {
      setLoading(true);

      const result = await searchMealByName(mealName);
      setMeal(result[0]);
    } catch (error) {
      console.log("Erreur détails :", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading ...</Text>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Meal not found.</Text>
      </View>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = getInstructionSteps(meal.strInstructions);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>‹ Go back</Text>
      </Pressable>

      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

      <Text style={styles.title}>{meal.strMeal}</Text>

      <View style={styles.metaBox}>
        <Text style={styles.metaText}>Category: {meal.strCategory}</Text>
        <Text style={styles.metaText}>Area: {meal.strArea}</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>

      {ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientRow}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.ingredient}>{item.ingredient}</Text>
          <Text style={styles.measure}>{item.measure}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>

      {steps.map((step, index) => (
        <View key={index} style={styles.stepCard}>
          <View style={styles.stepNumber}>
            <Text style={styles.stepNumberText}>{index + 1}</Text>
          </View>

          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      <View style={{ height: 30 }} />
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
    fontSize: 16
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
  image: {
    width: "100%",
    height: 260,
    borderRadius: 16,
    marginBottom: 15
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 15
  },
  metaBox: {
    backgroundColor: colors.lightGray,
    padding: 12,
    borderRadius: 12,
    marginBottom: 20
  },
  metaText: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 4
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.black,
    marginTop: 10,
    marginBottom: 12
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 10
  },
  bullet: {
    fontSize: 22,
    marginRight: 10,
    color: colors.black
  },
  ingredient: {
    flex: 1,
    fontSize: 16,
    color: colors.black
  },
  measure: {
    fontSize: 14,
    color: colors.gray
  },
  stepCard: {
    flexDirection: "row",
    backgroundColor: "#FAFAFA",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.dark,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12
  },
  stepNumberText: {
    color: colors.white,
    fontWeight: "bold"
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    color: colors.black
  }
});
