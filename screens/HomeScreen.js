import React, { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Pressable,
  Text,
} from "react-native";

import AppCard from "../components/AppCard";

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

export default function HomeScreen({ navigation }) {
  const [isGrid, setIsGrid] = useState(true);

  return (
    <View style={styles.container}>
      {/* Toggle Buttons */}
      <View style={styles.toggleContainer}>
        <Pressable
          style={[
            styles.button,
            isGrid && styles.activeButton,
          ]}
          onPress={() => setIsGrid(true)}
        >
          <Text style={styles.buttonText}>Grid</Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            !isGrid && styles.activeButton,
          ]}
          onPress={() => setIsGrid(false)}
        >
          <Text style={styles.buttonText}>Rows</Text>
        </Pressable>
      </View>

      {/* Apps */}
      <FlatList
        key={isGrid ? "grid" : "rows"}
        data={apps}
        numColumns={isGrid ? 2 : 1}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={
          isGrid
            ? { justifyContent: "space-between" }
            : undefined
        }
        renderItem={({ item }) => (
          <View
            style={{
              width: isGrid ? "48%" : "100%",
            }}
          >
            <AppCard
              title={item.name}
              icon={item.icon}
              isGrid={isGrid}
              onPress={() =>
                navigation.navigate(item.name)
              }
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#F5F5F5",
  },

  toggleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 15,
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#D3D3D3",
    borderRadius: 8,
    marginHorizontal: 5,
  },

  activeButton: {
    backgroundColor: "#4CAF50",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});