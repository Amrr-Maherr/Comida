import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function Splash({ navigation }) {
  useEffect(() => {
    const timer  = setTimeout(() => {
      // to replace the current screen to prevent the user from going back to the splash screen !!!
      navigation.replace("Onboarding_01");
    }, 3000)
    return ()=>{clearTimeout(timer)}
  }, []);
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FF6B57",
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View style={{ position: "absolute", top: 0, left: 0 }}>
        <Image
          style={{ width: 260, height: 325 }}
          source={require("../assets/Group.png")}
        />
      </View>

      <View style={{ alignItems: "center", justifyContent: "center", gap: 7 }}>
        <Image
          style={{ width: 188, height: 186 }}
          source={require("../assets/Isolation_Mode.png")}
        />
        <Text style={{ fontSize: 40, fontWeight: "400", color: "white" }}>
          Comida
        </Text>
      </View>

      <View style={{ position: "absolute", bottom: 0, right: 0 }}>
        <Image
          style={{ width: 260, height: 325 }}
          source={require("../assets/Group2.png")}
        />
      </View>
    </View>
  );
}
