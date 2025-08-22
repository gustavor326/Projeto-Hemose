import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={style.container}>
      <View style={style.body}>
        <Text style={style.title}>Olá usuário</Text>
        <View style={style.card1}>
          <Text style={style.subtitle}>
            Faltam <Text style={{ fontSize: 30 }}>23</Text> dias para sua doação
          </Text>
        </View>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#720808",
    alignItems: "center",
  },
  body: {
    flex: 1,
    marginTop: 100,
    gap: 19,
  },
  title: {
    fontSize: 24,
    color: "white",
    marginBottom: 8,
    width: 112,
  },
  subtitle: {
    color: "white",
    fontSize: 20,
    maxWidth: 267,
  },
  card1: {
    width: 318,
    height: 108,
    backgroundColor: "#D32F2F",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
});
