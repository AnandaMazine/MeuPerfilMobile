import React from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GitHubProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* === BLOCO 1: CABEÇALHO (Foto e Nomes) === */}
        <View style={styles.headerContainer}>
          <Image
            source={require("../../assets/images/perfil.jpg")}
            style={styles.profileImage}
          />
          <Text style={styles.fullName}>Ananda Mazine</Text>
          <Text style={styles.username}>@anandamazine</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>16</Text>
            <Text style={styles.statLabel}>repositories</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>05</Text>
            <Text style={styles.statLabel}>following</Text>
          </View>
        </View>

        <View style={styles.bioSection}>
          <Text style={styles.bioTitle}>Sobre mim</Text>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Text style={styles.infoText}>👩🏻‍💻 29 anos de idade</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoText}>📍 Miracatu - SP</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoText}>
              🌎 Formada em Turismo pela UNESP
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoText}>
              💻 4º sem. Desenvolvimento de Software e Multiplataforma pela FATEC
              Registro
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoText}>
              🚀 Buscando oportunidades para aplicar meus conhecimentos e
              evoluir na área
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.bioSection}>
          <Text style={styles.bioTitle}>Tecnologias e Ferramentas</Text>

          <View style={styles.techBlock}>
            <Text style={styles.boldText}>💻 Linguagens</Text>
            <Text style={styles.techListText}>
              Java • JavaScript • TypeScript • Python • PHP • HTML
            </Text>
          </View>

          <View style={styles.techBlock}>
            <Text style={styles.boldText}>⚙️ Frameworks</Text>
            <Text style={styles.techListText}>Spring Boot • Express</Text>
          </View>

          <View style={styles.techBlock}>
            <Text style={styles.boldText}>🌐 Runtime / Ambiente</Text>
            <Text style={styles.techListText}>Node.js</Text>
          </View>

          <View style={styles.techBlock}>
            <Text style={styles.boldText}>🛠️ Ferramentas</Text>
            <Text style={styles.techListText}>
              Git & GitHub • Postman • JUnit • Nodemon
            </Text>
          </View>

          <View style={styles.techBlock}>
            <Text style={styles.boldText}>🗄️ Banco de Dados</Text>
            <Text style={styles.techListText}>SQL • NoSQL</Text>
          </View>
        </View>

        <View style={styles.divider} />
        <View style={styles.bioSection}>
          <Text style={styles.bioTitle}>Contato</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoText}>
            • LinkedIn: https://www.linkedin.com/in/anandamazine/
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoText}>
            • Email: anandacristine1@gmail.com
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.bioSection}>
          <Text style={styles.bioTitle}>Pinned Repositories</Text>

          {/* Card 1 */}
          <View style={styles.repoCard}>
            <Text style={styles.repoName}>memori</Text>
            <View style={styles.repoFooter}>
              <View
                style={[styles.languageDot, { backgroundColor: "#f1e05a" }]}
              />
              <Text style={styles.repoLanguage}>JavaScript</Text>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.repoCard}>
            <Text style={styles.repoName}>MeuPerfilMobile</Text>
            <View style={styles.repoFooter}>
              <View
                style={[styles.languageDot, { backgroundColor: "#4a4dff" }]}
              />
              <Text style={styles.repoLanguage}>TypeScript</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF9F6",
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  headerContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: "#E8E2D8",
  },
  fullName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#24292E",
    marginTop: 15,
  },
  username: {
    fontSize: 18,
    color: "#586069",
    fontWeight: "300",
    marginBottom: 10,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E1E4E8",
    borderRadius: 15,
    paddingVertical: 4,
    paddingHorizontal: 5,
    backgroundColor: "#FAFBFB",
  },
  // Seção de Informações Pontuais
  infoSection: {
    width: "100%",
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  infoText: {
    fontSize: 15,
    color: "#24292E",
    marginLeft: 10,
  },
  boldText: {
    fontSize: 15,
    color: "#24292E",
    marginLeft: 10,
    fontWeight: "bold",
  },
  techBlock: {
    paddingVertical: 10,
    flexDirection: "column",
    alignItems: "flex-start",
  },
  techListText: {
    fontSize: 15,
    color: "#586069",
    marginLeft: 10,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#E1E4E8",
    width: "100%",
    marginVertical: 15,
  },
  bioSection: {
    width: "100%",
  },
  bioTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  bioTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#24292E",
  },
  bioText: {
    fontSize: 15,
    color: "#24292E",
    lineHeight: 24,
    textAlign: "justify",
  },
  statsContainer: {
    flexDirection: "row",
    marginTop: 10,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: "row",
    marginRight: 15,
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "bold",
    color: "#24292E",
    fontSize: 14,
  },
  statLabel: {
    color: "#586069",
    marginLeft: 4,
    fontSize: 14,
  },
  repoCard: {
    borderWidth: 1,
    borderColor: "#E1E4E8",
    borderRadius: 6,
    padding: 16,
    marginTop: 12,
    backgroundColor: "#FFFFFF",
  },
  repoName: {
    color: "#0366d6",
    fontWeight: "bold",
    fontSize: 14,
  },
  repoFooter: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
  },
  repoLanguage: {
    color: "#586069",
    fontSize: 12,
  },
});
