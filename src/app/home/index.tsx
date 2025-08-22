import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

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
        <View style={style.card2}>
          <Text style={style.subtitle}>Banco de sangue</Text>
        </View>
        <View style={style.container2}>
          <View style={style.card3}></View>
          <View style={style.containerButton}>
            <TouchableOpacity style={style.button1}>
              <Text style={style.p}>Agende sua doação</Text>
            </TouchableOpacity>
            <TouchableOpacity style={style.button1}>
              <Text style={style.p}>Campanhas de doação</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={style.card4}></View>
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
    marginTop: 60,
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
  container2: {
    flexDirection: "row",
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
  card2: {
    width: 318,
    height: 87,
    backgroundColor: "#423E3E",
    borderRadius: 30,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.6,
    shadowRadius: 7,
  },
  containerButton: {
    flex: 1,
    gap: 19,
    alignItems: "flex-end",
  },
  card3: {
    width: 89,
    height: 148,
    backgroundColor: "#423E3E",
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.3,
  },
  card4: {
    width: 313,
    height: 138,
    backgroundColor: "#423E3E",
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  button1: {
    width: 212,
    height: 64,
    backgroundColor: "#D32F2F",
    borderRadius: 20,
    color: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  p: {
    color: "white",
    fontSize: 16,
  },
});
