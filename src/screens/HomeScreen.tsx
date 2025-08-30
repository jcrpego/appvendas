import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from "../../app/(tabs)/index";

const {width } = Dimensions.get("window");
type NavProp = StackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
    const navigation = useNavigation<NavProp>();
    
    return (
        <View style={styles.container}>
            <Image
                style={styles.logo}
                source={require('../../assets/images/vendasOnlineCel.jpg')}
            />

            <Text style={styles.title}>VENDAS ONLINE</Text>

            {/* Pressable com efeito visual de cor diferente ao pressionar */}
            <Pressable
                style={({ pressed }) => [
                    styles.button,
                    { backgroundColor: pressed ? '#45a049' : '#594cafff' }, // Mudança de cor no pressionamento
                ]}
                onPress={() => navigation.navigate("Login")}
            >
                <Text style={styles.buttonText}>Agendar</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    logo: {
        width: 400,
        height: 400,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    button: {
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        width: 200,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
