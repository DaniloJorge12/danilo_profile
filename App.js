import { StatusBar } from "react-native";
import { StyleSheet, Text, View, Image } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image style={styles.imagem} source={require('./assets/malcolm.png')}/>
        <Text style={styles.nome}>DANILO</Text>
        <Text style={styles.subtitulo}>PROFISSA DEVOLEPER</Text>
        <View style={styles.icons}>
          <FontAwesome name="github" size={50} color="black" />
          <FontAwesome name="linkedin-square" size={50} color="blue" />
          <FontAwesome name="envelope" size={50} color="green" />
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3c4068",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  subtitulo: {
    color: "#383e77",
  },
  card: {
    width: 290,
    height: 340,
    borderRadius: 20,
    gap: 5,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 100
  },
  nome: {
    fontWeight: 'bold',
    fontSize: 25,
    color: "black"
  },
  icons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 40,
  },
  imagem: {
    width: 120,
    height: 120,
    borderRadius: 50,
  }
});
