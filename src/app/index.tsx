import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handlePress = () => {
    alert("Você clicou no botão!");
  };

  return (
    <SafeAreaView style={style.teste}>
      <View style={style.bodyContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={{ width: 120, height: 120, resizeMode: "contain" }}
        />

        <View style={style.card}>
          <Text style={style.title}>Login</Text>
          <TextInput
            style={style.input}
            placeholder="Email : "
            placeholderTextColor="white"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={style.input}
            placeholder="Senha : "
            placeholderTextColor="white"
            value={senha}
            onChangeText={setSenha}
          />
          <View style={style.container}>
            <TouchableOpacity
              style={style.button1}
              onPress={() => router.replace("/home")}
            >
              <Text style={style.p}>SIGN IN</Text>
            </TouchableOpacity>

            <TouchableOpacity style={style.button2} onPress={handlePress}>
              <Text style={style.pGoogle}>G</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={style.help}>
          <Text style={style.pHelp}>Não possui uma conta ? cadastre-se</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  teste: {
    flex: 1,
    backgroundColor: "#720808",
  },
  body: {
    flex: 1,
    backgroundColor: "#720808",
  },
  bodyContainer: {
    flex: 1,
    marginTop: 20,
    gap: 50,
    alignItems: "center",
  },
  help: {
    alignSelf: "center",
  },
  title: {
    color: "white",
    fontSize: 32,
    padding: 30,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#423E3E",
    height: 386,
    width: 305,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  input: {
    backgroundColor: "#676464",
    width: 260,
    height: 60,
    borderRadius: 20,
    alignSelf: "center",
    marginTop: 20,
    paddingHorizontal: 25,
    color: "white",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  container: {
    flexDirection: "row",
    margin: "auto",
    gap: 11,
  },
  button1: {
    width: 155,
    height: 59,
    backgroundColor: "#D32F2F",
    borderRadius: 20,
    color: "white",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
  },
  button2: {
    width: 96,
    height: 59,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 7,
    alignItems: "center",
  },
  p: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  pGoogle: {
    color: "#6F9CFF",
    fontSize: 30,
    fontWeight: "bold",
  },
  pHelp: {
    color: "white",
    fontSize: 15,
  },
});
