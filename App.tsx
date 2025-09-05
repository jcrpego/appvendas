import { NavigationContainer } from "@react-navigation/native";
import RootStack from "../appvendas/app/(tabs)/index";
 
export default function App() {
  return (
<NavigationContainer>
<RootStack />
</NavigationContainer>
  );
}