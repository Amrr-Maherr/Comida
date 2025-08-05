import { ImageBackground, Image, Text, View } from "react-native";
import NextButton from "./Components/NextButton";

export default function Onboarding_03({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/Group.png")}
      style={{
        flex: 1,
        backgroundColor: "#FFC529",
        alignItems: "center",
        justifyContent: "space-between",
      }}
      imageStyle={{ resizeMode: "cover" }}
    >
      <View style={{ marginTop: 0 }}>
        <Image
          style={{ width: 441, height: 441 }}
          source={require("../assets/Fresh beef burger isolated -1 2.png")}
        />
      </View>
      <View style={{ width: "100%", paddingHorizontal: 25, marginBottom: 50 }}>
        <Text
          style={{
            fontSize: 36,
            fontWeight: "800",
            color: "black",
            marginBottom: 50,
          }}
        >
          Good music and good food makes me happy.
        </Text>

        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            gap: 16.93,
          }}
        >
          <NextButton onPress={() => navigation.replace("Splash")} />
        </View>
      </View>
    </ImageBackground>
  );
}
