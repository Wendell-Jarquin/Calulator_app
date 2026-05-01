import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar, View } from "react-native";
import { globalStyles } from "../styles/global-styles";

const RootLayout = () => {
  const [loaded] = useFonts({
    "SpaceMono": require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <View style={globalStyles.container}>
      <Slot />
      <StatusBar />
    </View>
  );
};

export default RootLayout;