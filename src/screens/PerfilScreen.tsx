import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";

const PerfilScreen: React.FC = () => {
  const [nome, setNome] = useState<string>("Maria Julia");
  const [meta, setMeta] = useState<string>("Migrar para área de IA e Dados");

  function handleSalvar() {
    console.log("Perfil atualizado:", { nome, meta });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.container}>
            <Text style={styles.title}>Meu perfil</Text>

            <Text style={styles.label}>Nome</Text>
            <TextInput
              style={styles.input}
              value={nome}
              onChangeText={setNome}
              placeholder="Digite seu nome"
              placeholderTextColor="#999"
            />

            <Text style={styles.label}>Meta profissional</Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              value={meta}
              onChangeText={setMeta}
              multiline
              placeholder="Descreva sua meta profissional"
              placeholderTextColor="#999"
            />

            <View style={styles.buttonContainer}>
              <Button title="Salvar alterações" onPress={handleSalvar} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
    paddingTop: Platform.OS === "android" ? 30 : 0,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
  },
  label: {
    color: "#FFFFFF",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#1C2135",
    color: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  inputMultiline: {
    height: 80,
    textAlignVertical: "top",
  },
  buttonContainer: {
    marginTop: 8,
  },
});

export default PerfilScreen;
