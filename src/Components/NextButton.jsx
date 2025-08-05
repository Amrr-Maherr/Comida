import { Pressable, Text } from "react-native";

export default function NextButton({ onPress }) {
  return (
    <>
      <Pressable
        onPress={onPress}
        style={{
          width: "100%",
          height: 54,
          backgroundColor: "#FFFFFF",
          borderRadius: 30,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "600" }}>Next</Text>
      </Pressable>
    </>
  );
}
