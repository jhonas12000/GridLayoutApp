import React from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";

const apps = [
  {
    id: "1",
    name: "Calls",
    icon: require("../assets/icons/calls.png"),
  },
  {
    id: "2",
    name: "Camera",
    icon: require("../assets/icons/camera.png"),
  },
  {
    id: "3",
    name: "Messages",
    icon: require("../assets/icons/messages.png"),
  },
  {
    id: "4",
    name: "Music",
    icon: require("../assets/icons/music.png"),
  },
  {
    id: "5",
    name: "Photos",
    icon: require("../assets/icons/photos.png"),
  },
];

export default function RowsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={apps}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}
            onPress={() => navigation.navigate(item.name)}
          >
            <Image
              source={item.icon}
              style={styles.icon}
            />

            <Text style={styles.title}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 10,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#F5F5F5",

    padding: 12,
    marginVertical: 8,

    borderRadius: 12,

    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 20,
  },

  title: {
    fontSize: 17,
    fontWeight: "600",
  },
});