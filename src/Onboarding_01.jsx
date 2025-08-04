import { Image, Pressable, Text, View } from "react-native";

export default function Onboarding_01() {
    return (
      <>
        <View
          style={{
            flex: 1,
            backgroundColor: "#FF6B57",
            position: "relative",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <View style={{ position: "absolute", top: 0, left: 0 }}>
            <Image
              style={{ width: 500, height: 700 }}
              source={require("../assets/pizza.png")}
            />
          </View>
          <View style={{ marginTop: "auto", marginBottom: 40 }}>
            <View
              style={{
                marginBottom: 50,
                marginHorizontal: "auto",
                paddingHorizontal: 25,
              }}
            >
              <Text
                style={{ textAlign: "end", fontSize: 36, fontWeight: "800" }}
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
              }}
            >
              <Pressable
                style={{
                  width: 154.07,
                  height: 54,
                  backgroundColor: "#FFFFFF",
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "600" }}>Sign up</Text>
              </Pressable>
              <Pressable
                style={{
                  width: 154.07,
                  height: 54,
                  backgroundColor: "#242731",
                  borderRadius: 30,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "600",color:"white" }}>Login</Text>
              </Pressable>
            </View>
          </View>
          <View style={{ position: "absolute", bottom: 0, left: 0 }}>
            <Image
              style={{ width: 487.02, height: 386.45 }}
              source={require("../assets/Group.png")}
            />
          </View>
        </View>
      </>
    );
}