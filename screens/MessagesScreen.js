import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function MessagesScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/icons/messages.png")}
        style={styles.icon}
      />

      <Text style={styles.title}>Messages</Text>
      <Text style={styles.subtitle}>
        Welcome to your Messages
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  icon: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    color: "#666",
  },
});