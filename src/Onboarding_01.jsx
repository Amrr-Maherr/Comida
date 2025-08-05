import { useEffect } from "react";
import { Image, ImageBackground, Text, View } from "react-native";
import NextButton from "./Components/NextButton";

export default function Onboarding_01({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/Group.png")}
      style={{
        flex: 1,
        backgroundColor: "#FF6B57",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
      imageStyle={{ resizeMode: "cover" }}
    >
      <Image
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 500,
          height: 700,
        }}
        source={require("../assets/pizza.png")}
      />
      <View style={{ marginTop: "auto", marginBottom: 40 }}>
        <View
          style={{
            marginBottom: 50,
            marginHorizontal: "auto",
            paddingHorizontal: 25,
          }}
        >
          <Text
            style={{
              textAlign: "end",
              fontSize: 36,
              fontWeight: "800",
              color: "white",
            }}
          >
            I don't feel like cooking. Let's order food delivery.
          </Text>
        </View>

        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            gap: 16.93,
            paddingHorizontal: 25,
          }}
        >
          <NextButton onPress={() => navigation.replace("Onboarding_02")} />
        </View>
      </View>
    </ImageBackground>
  );
}
