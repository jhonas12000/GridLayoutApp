import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
} from "react-native";

export default function AppCard({
  title,
  icon,
  onPress,
  isGrid,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        !isGrid && styles.rowCard,
      ]}
      onPress={onPress}
    >
      <Image
        source={icon}
        style={[
          styles.icon,
          !isGrid && styles.rowIcon,
        ]}
        resizeMode="contain"
      />

      <Text
        style={[
          styles.title,
          !isGrid && styles.rowTitle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    height: 150,
    backgroundColor: "#fff",
    borderRadius: 15,

    justifyContent: "flex-start",
    alignItems: "center",

    paddingTop: 12,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",

    height: 80,

    paddingTop: 0,
    paddingHorizontal: 18,
  },

  icon: {
    width: 105,
    height: 105,
    marginBottom: 2,
  },

  rowIcon: {
    width: 45,
    height: 45,
    marginBottom: 0,
    marginRight: 20,
  },

  title: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
  },

  rowTitle: {
    marginTop: 0,
    fontSize: 18,
  },
});