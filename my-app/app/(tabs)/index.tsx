import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  ScrollView, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <ScrollView>
        {/* --- CABEÇALHO (Baseado no seu linear-gradient) --- */}
        <View style={styles.header}>
          <View style={styles.logoArea}>
            <Image 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/21/21601.png' }} 
              style={styles.logoImg} 
            />
            <Text style={styles.headerTitle}>Portal de Notícias</Text>
          </View>
          <Text style={styles.liveTag}>● AO VIVO</Text>
        </View>

        {/* --- NOTÍCIA DE DESTAQUE (index.html) --- */}
        <View style={styles.mainCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1585829365234-781f8c484603?w=800' }} 
            style={styles.mainImage} 
          />
          <View style={styles.cardContent}>
            <Text style={styles.mainTitle}>Guerra na Ucrânia: Últimas atualizações sobre o conflito</Text>
            <Text style={styles.description}>
              As negociações continuam enquanto a situação no leste europeu permanece tensa. Confira os detalhes exclusivos.
            </Text>
          </View>
        </View>

        {/* --- LISTA DE NOTÍCIAS (Seção Nacional) --- */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>NACIONAL</Text>
          
          <View style={styles.smallCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400' }} 
              style={styles.smallImage} 
            />
            <View style={styles.smallCardText}>
              <Text style={styles.smallTitle}>Educação e Segurança</Text>
              <Text style={styles.smallDescription}>Novas políticas públicas são debatidas no STF hoje.</Text>
            </View>
          </View>

          <View style={styles.smallCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=400' }} 
              style={styles.smallImage} 
            />
            <View style={styles.smallCardText}>
              <Text style={styles.smallTitle}>Mercado Financeiro</Text>
              <Text style={styles.smallDescription}>Bolsa de Valores opera em alta nesta manhã.</Text>
            </View>
          </View>
        </View>

        {/* --- RODAPÉ (Inspirado nas colunas do seu style.css) --- */}
        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <View style={styles.footerColumn}>
              <Text style={styles.footerHeading}>ECONOMIA</Text>
              <Text style={styles.footerLink}>Investimentos</Text>
              <Text style={styles.footerLink}>Bolsa de Valores</Text>
            </View>
            <View style={styles.footerColumn}>
              <Text style={styles.footerHeading}>SAÚDE</Text>
              <Text style={styles.footerLink}>Vacinação</Text>
              <Text style={styles.footerLink}>Alimentação</Text>
            </View>
          </View>
          <Text style={styles.footerCopy}>© 2026 Portal de Notícias</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // body { background-color: #f5f5f5 }
  },
  header: {
    backgroundColor: '#1a1a1a', // Simula o início do seu gradiente
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 3,
    borderBottomColor: '#d30000', // Detalhe vermelho
  },
  logoArea: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImg: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  liveTag: {
    color: '#ff5858', // .live { color: #ff5858 }
    fontWeight: 'bold',
    fontSize: 12,
  },
  mainCard: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 5, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  mainImage: {
    width: '100%',
    height: 220,
  },
  cardContent: {
    padding: 15,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  sectionContainer: {
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d30000', // Vermelho dos seus links hover
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#d30000',
    paddingLeft: 8,
  },
  smallCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
  },
  smallImage: {
    width: 80,
    height: 80,
    borderRadius: 6,
  },
  smallCardText: {
    flex: 1,
    marginLeft: 12,
  },
  smallTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#333',
  },
  smallDescription: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#1a1a1a',
    padding: 25,
    marginTop: 10,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  footerColumn: {
    width: '45%',
  },
  footerHeading: {
    color: '#d30000',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 14,
  },
  footerLink: {
    color: '#bbb',
    fontSize: 12,
    marginBottom: 6,
  },
  footerCopy: {
    color: '#555',
    fontSize: 11,
    textAlign: 'center',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingTop: 15,
  },
});