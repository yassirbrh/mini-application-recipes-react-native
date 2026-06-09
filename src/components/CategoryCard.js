import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../styles/colors";

export default function CategoryCard({ category, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={[styles.imageBox, selected && styles.selected]}>
        <Image
          source={{ uri: category.strCategoryThumb }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={[styles.title, selected && styles.selectedTitle]}>
        {category.strCategory}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
    alignItems: "center"
  },
  imageBox: {
    width: 105,
    height: 85,
    backgroundColor: colors.lightGray,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    padding: 8
  },
  selected: {
    backgroundColor: colors.primary
  },
  image: {
    width: 85,
    height: 65
  },
  title: {
    marginTop: 6,
    fontSize: 14,
    color: colors.black,
    fontWeight: "500"
  },
  selectedTitle: {
    color: colors.primary,
    fontWeight: "bold"
  }
});
