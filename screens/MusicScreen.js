import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function MusicScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/icons/music.png")}
        style={styles.icon}
      />

      <Text style={styles.title}>Music</Text>
      <Text style={styles.subtitle}>
        Welcome to the Music Selection Screen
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