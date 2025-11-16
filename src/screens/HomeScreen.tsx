
import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";

const trilhasResumo = [
  { id: 1, titulo: "Introdução à IA", carga: "8h", nivel: "Iniciante" },
  { id: 2, titulo: "Fundamentos de Dados", carga: "10h", nivel: "Iniciante" },
  { id: 3, titulo: "Soft Skills para Tech", carga: "6h", nivel: "Intermediário" },
];

const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Olá, bem-vinda ao SkillUpPlus 2030+</Text>
        <Text style={styles.subtitle}>
          Veja algumas trilhas recomendadas para você.
        </Text>

        <ScrollView style={styles.scroll}>
          {trilhasResumo.map((trilha) => (
            <TouchableOpacity key={trilha.id} style={styles.card}>
              <Text style={styles.cardTitle}>{trilha.titulo}</Text>
              <Text style={styles.cardText}>
                Carga horária: {trilha.carga} • Nível: {trilha.nivel}
              </Text>
              <Text style={styles.cardLink}>Ver detalhes</Text>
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#B0B3C0",
    marginBottom: 16,
  },
  scroll: {
    marginTop: 8,
  },
  card: {
    backgroundColor: "#1C2135",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  cardText: {
    color: "#D0D3E0",
    marginBottom: 8,
  },
  cardLink: {
    color: "#7FB5FF",
    fontWeight: "500",
  },
});

export default HomeScreen;
