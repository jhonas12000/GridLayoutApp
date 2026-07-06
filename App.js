import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import RowsScreen from "./screens/RowsScreen";
import CallsScreen from "./screens/CallsScreen";
import CameraScreen from "./screens/CameraScreen";
import MessagesScreen from "./screens/MessagesScreen";
import MusicScreen from "./screens/MusicScreen";
import PhotosScreen from "./screens/PhotosScreen";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Grid Layout App" }}
        />
        <Stack.Screen
          name="Rows"
          component={RowsScreen}
          options={{ title: "Rows Layout" }}
        />

        <Stack.Screen name="Calls" component={CallsScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="Messages" component={MessagesScreen} />
        <Stack.Screen name="Music" component={MusicScreen} />
        <Stack.Screen name="Photos" component={PhotosScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}