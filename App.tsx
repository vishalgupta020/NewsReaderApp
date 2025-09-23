import React from "react";
import { View } from "react-native";
import NewsScreen from "./src/screens/NewsScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <NewsScreen />
      </View>
    </SafeAreaProvider>
  );
};

export default App;
