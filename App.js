import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button } from "react-native";

export default function App() {

  const [temperatura, setTemperatura] = useState(0)
  const [tempCalc, setTempCalc] = useState(0)

  const calcular = () => {
    setTempCalc((temperatura * 1.8) + 32)
  }

  return (
    <View style={styles.container}>
      <TextInput
        keyboardType="decimal-pad"
        value={temperatura}
        onChangeText={(text) => {
          const cleaned = text.replace(/[^0-9,.-]/g, "");
          setTemperatura(cleaned);
        }}
        placeholder="Ex: 36,5"
      />{" "}

      <Button onPress={calcular} title="Converter"></Button>
      <Text>{tempCalc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
