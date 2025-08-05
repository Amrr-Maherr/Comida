import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Splash from "./src/Splash";
import Onboarding_01 from "./src/Onboarding_01";
import Onboarding_02 from "./src/Onboarding_02";
import Onboarding_03 from "./src/Onboarding_03";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Onboarding_01" component={Onboarding_01} />
        <Stack.Screen name="Onboarding_02" component={Onboarding_02} />
        <Stack.Screen name="Onboarding_03" component={Onboarding_03} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
