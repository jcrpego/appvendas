import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { RootStackParamList } from "../../app/(tabs)/index";

const { width } = Dimensions.get("window");
type NavProp = StackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        style={styles.logo}
        source={require("../../assets/images/VendasOnline.png")}
      />

      {/* Nome do app */}
      <Text style={styles.title}>VENDAS ONLINE</Text>
      <Text style={styles.subtitle}>Suas compras de forma simples e rapida</Text>

      {/* Botoes */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: pressed ? "#45a049" : "#594cafff" },
          ]}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>ENTRAR</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.buttonOutline,
            { borderColor: pressed ? "#45a049" : "#594cafff" },
          ]}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.buttonOutlineText}>CRIAR CONTA</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
    resizeMode: "contain",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 40,
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    gap: 15,
  },
  button: {
    width: "80%",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonOutline: {
    width: "80%",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 2,
  },
  buttonOutlineText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#594cafff",
  },
});
