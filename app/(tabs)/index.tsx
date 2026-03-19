import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* ScrollView permite rolar a tela se o conteúdo for grande */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* 1. Foto de Perfil (Topo) */}
        <View style={styles.imageContainer}>
          <Image 
            source={require('C:/Users/Ananda/Desktop/MeuPerfil/assets/perfil.jpg')}
            style={styles.profileImage} 
          />
        </View>

        {/* 2. "Div" (View) de Dados Pontuais */}
        <View style={styles.dataContainer}>
          <Text style={styles.nameHeader}>Ananda Mazine</Text>
          
          <View style={styles.dataItem}>
            <Text style={styles.dataLabel}>Idade:</Text>
            <Text style={styles.dataValue}>29 anos</Text>
          </View>
          
          <View style={styles.dataItem}>
            <Text style={styles.dataLabel}>Cidade:</Text>
            <Text style={styles.dataValue}>Miracatu/SP</Text>
          </View>
          
          <View style={styles.dataItem}>
            <Text style={styles.dataLabel}>Curso:</Text>
            <Text style={styles.dataValue}>Desenvolvimento de Software e Multiplataforma</Text>
          </View>

          <View style={styles.dataItem}>
            <Text style={styles.dataLabel}>Faculdade:</Text>
            <Text style={styles.dataValue}>FATEC Registro</Text>
          </View>
        </View>

        {/* 3. "Div" (View) de Informações de Texto (Bio) */}
        <View style={styles.bioContainer}>
          <Text style={styles.bioTitle}>FORMAÇÃO PROFISSIONAL</Text>
          <Text style={styles.bioText}>
            Cursando o quarto semestre de Desenvolvimento de Software e Multiplataforma pela FATEC. Já sou formada em Turismo pela Universidade Estadual Paulista - UNESP, possuo três anos de experiência na indústria hoteleira. Durante meu Intercâmbio Cultural nos Estados Unidos, atuei como Assistente Pessoal e Especialista em Cuidados Infantis (Au Pair), adquirindo habilidades como gerenciamento de tempo, multitarefa e resolução de problemas. Atualmente, estou me aventurando em novos conhecimentos na área de Tecnologia.
          </Text>
        </View>

        <View style={styles.bioContainer}>
          <Text style={styles.bioTitle}>HOBBIES E INTERESSES</Text>
          <Text style={styles.bioText}>
            Sou apaixonada por viajar e criar novas experiências. Além disso, sou do time que ama um bom café, ler um livro e se aventurar em quebra-cabeças ou palavras cruzadas. Adoro um desafio de jogos de tabuleiro e me emociono com um filme de drama. Para manter o corpo em movimento, alterno entre a musculação, o pilates e, agora, estou descobrindo o prazer de correr. Tenho um pezinho nas artes: já toquei muito violão e adoro estudar teoria musical. Se o plano envolver teatro, exposições culturais ou apenas sair com os amigos para bater papo, eu sempre estou dentro!
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F2ED',
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  imageContainer: {
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#4A5D4E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  profileImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 5,
    borderColor: '#E8E2D8',

  },
  dataContainer: {
    backgroundColor: '#FCFAFA',
    width: '90%',
    borderRadius: 24,
    padding: 25,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8E2D8',
  },
  nameHeader: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A0522D',
    textAlign: 'center',
    marginBottom: 15,
  },
  dataItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBE3',
  },
  dataLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#A0522D',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dataValue: {
    fontSize: 16,
    color: '#4E4B48',
    fontWeight: '500',
    textAlign: 'auto',
  },
  bioContainer: {
    backgroundColor: '#FCFAFA',
    width: '90%',
    borderRadius: 24,
    padding: 25,
    borderLeftWidth: 4,
    borderLeftColor: '#A0522D',
    marginBottom: 15,
  },
  bioTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#A0522D',
    marginBottom: 15,
  },
  bioText: {
    fontSize: 16,
    color: '#4E4B48',
    lineHeight: 26,
    textAlign: 'justify',
  },
  highlightText: {
    color: '#A0522D',
    fontWeight: 'bold',
  },
});