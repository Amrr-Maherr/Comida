import { ImageBackground, Image, Text, View } from "react-native";
import NextButton from "./Components/NextButton";

export default function Onboarding_02({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/Group.png")}
      style={{
        flex: 1,
        backgroundColor: "#7BD3A5",
        alignItems: "center",
        justifyContent: "space-between",
      }}
      imageStyle={{ resizeMode: "cover" }}
    >
      <View style={{ maxWidth: 281, position: "absolute", top: 59, left: 25 }}>
        <Text style={{ fontSize: 36, fontWeight: "800", color: "white" }}>
          Donut worry, be happy and eat more donuts!
        </Text>
      </View>
      <View style={{ marginTop: 250 }}>
        <Image
          style={{ width: 397.89, height: 496.04 }}
          source={require("../assets/dounat.png")}
        />
      </View>
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 16.93,
          marginTop: "auto",
          paddingBottom: 50,
          paddingHorizontal: 25,
        }}
      >
        <NextButton onPress={() => navigation.replace("Onboarding_03")} />
      </View>
    </ImageBackground>
  );
}
