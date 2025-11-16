import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

type Trilha = {
  id: number;
  titulo: string;
  area: string;
  nivel: string;
};

const trilhas: Trilha[] = [
  { id: 1, titulo: "IA para Iniciantes", area: "IA", nivel: "Iniciante" },
  { id: 2, titulo: "Gestão de Projetos Ágeis", area: "Gestão", nivel: "Intermediário" },
  { id: 3, titulo: "Sustentabilidade na Prática", area: "Sustentabilidade", nivel: "Iniciante" },
  { id: 4, titulo: "Análise de Dados com Python", area: "Dados", nivel: "Intermediário" },
];

const TrilhasScreen: React.FC = () => {
  const [areaSelecionada, setAreaSelecionada] = useState<string>("todos");

  const trilhasFiltradas =
    areaSelecionada === "todos"
      ? trilhas
      : trilhas.filter((t) => t.area === areaSelecionada);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Trilhas de aprendizado</Text>
        <Text style={styles.subtitle}>Filtre por área de interesse:</Text>

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={areaSelecionada}
            onValueChange={(value) => setAreaSelecionada(value)}
            style={styles.picker}
          >
            <Picker.Item label="Todas as áreas" value="todos" />
            <Picker.Item label="Inteligência Artificial" value="IA" />
            <Picker.Item label="Gestão" value="Gestão" />
            <Picker.Item label="Sustentabilidade" value="Sustentabilidade" />
            <Picker.Item label="Dados" value="Dados" />
          </Picker>
        </View>

        <ScrollView style={styles.scroll}>
          {trilhasFiltradas.map((trilha) => (
            <TouchableOpacity key={trilha.id} style={styles.card}>
              <Text style={styles.cardTitle}>{trilha.titulo}</Text>
              <Text style={styles.cardText}>Área: {trilha.area}</Text>
              <Text style={styles.cardText}>Nível: {trilha.nivel}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1020",
    paddingTop: Platform.OS === "android" ? 30 : 0,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#B0B3C0",
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: "#1C2135",
    borderRadius: 8,
    marginBottom: 12,
  },
  picker: {
    color: "#FFFFFF",
  },
  scroll: {
    marginTop: 8,
  },
  card: {
    backgroundColor: "#1C2135",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  cardText: {
    color: "#D0D3E0",
  },
});

export default TrilhasScreen;
