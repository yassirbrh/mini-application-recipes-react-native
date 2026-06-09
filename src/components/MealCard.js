import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../styles/colors";

export default function MealCard({ meal, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

      <View style={styles.footer}>
        <Text style={styles.title} numberOfLines={2}>
          {meal.strMeal}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: colors.lightGray,
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: 150
  },
  footer: {
    minHeight: 55,
    justifyContent: "center",
    paddingHorizontal: 8
  },
  title: {
    fontSize: 14,
    textAlign: "center",
    color: colors.black,
    fontWeight: "600"
  }
});
