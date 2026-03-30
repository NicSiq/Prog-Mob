import { Input } from "@/components/input";
import { Image, StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={styles.title}>Programação Mobile.</Text>
      <Text style={styles.subtitle}>Acesse a sua conta.</Text>
      <Text minimumFontScale={1506} style={{}}>Bem-vindo(a) à disciplina de Programação Mobile.</Text>

      <Image
        source={require("/home/escola/Mobilette/my-app/src/assets/castaldi.jpg")}
        style={styles.illustration}
      />
      <View style={styles.form}>
        <input placeholder="E-mail" />
        <input placeholder="Senha" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FDFDFD",
    padding: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
  },
  form: {
    marginTop: 30,
    gap: 24,
  },
  illustration: {
    width: "25%",
    height: 300,
  },
});