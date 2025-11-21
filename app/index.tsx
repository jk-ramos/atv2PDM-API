import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image, 
  ActivityIndicator, 
  StatusBar,
  TouchableOpacity, 
  Alert,
  Modal,        
  ScrollView    
} from 'react-native';

const ICON_STORE = 'https://cdn-icons-png.flaticon.com/512/126/126122.png'; 
const ICON_CART = 'https://cdn-icons-png.flaticon.com/512/126/126083.png';  
const ICON_CLOSE = 'https://cdn-icons-png.flaticon.com/512/2976/2976286.png'; 
// --- DEFINIÇÃO DO TIPO DE DADO ---
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// --- COMPONENTE DO CARD DE PRODUTO ---
const ProductCard = ({ item, onOpen }: { item: Product, onOpen: (item: Product) => void }) => (
  <TouchableOpacity 
    style={styles.card} 
    activeOpacity={0.9} 
    onPress={() => onOpen(item)} 
  >
    <Image 
      source={{ uri: item.image }} 
      style={styles.productImage} 
      resizeMode="contain" 
    />

    <View style={styles.textContainer}>
      <Text style={styles.categoryText}>{item.category.toUpperCase()}</Text>
      <Text style={styles.titleText} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.descriptionText} numberOfLines={2}>{item.description}</Text>

      <View style={styles.ratingContainer}>
        <Text style={styles.ratingText}>★ {item.rating.rate} ({item.rating.count})</Text>
      </View>

      <View style={styles.priceRow}>
        <Text style={styles.priceText}>R$ {item.price.toFixed(2)}</Text>
        
        {/* Botão Adicionar */}
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => Alert.alert("Carrinho", `${item.title} adicionado!`)}
        >
          <Text style={styles.addButtonText}>ADICIONAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Guarda o produto para mostrar no modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#004E64" />
        <Text style={{ marginTop: 10, color: '#004E64' }}>Buscando Coleção...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#003B4D" />
      
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Image source={{ uri: ICON_STORE }} style={styles.headerIcon} />
          <Text style={styles.headerTitle}>Vintage Store</Text>
          <Image source={{ uri: ICON_CART }} style={styles.headerIcon} />
        </View>
        <Text style={styles.headerSubtitle}>Moda Acessórios e Eletrônicos</Text>
      </View>

      {/* LISTA */}
      <FlatList
        data={products}
        renderItem={({ item }) => <ProductCard item={item} onOpen={setSelectedProduct} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* --- MODAL DE DETALHES DO PRODUTO --- */}
      <Modal
        animationType="slide" 
        transparent={false}
        visible={selectedProduct !== null} 
        onRequestClose={() => setSelectedProduct(null)} 
      >
        {selectedProduct && (
          <View style={styles.modalContainer}>
            
            {/* Botão Fechar (X) */}
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={() => setSelectedProduct(null)}
            >
              <Image source={{ uri: ICON_CLOSE }} style={styles.closeIcon} resizeMode="contain" />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.modalContent}>
              {/* Imagem Grande */}
              <Image 
                source={{ uri: selectedProduct.image }} 
                style={styles.modalImage} 
                resizeMode="contain" 
              />

              {/* Título Completo */}
              <Text style={styles.modalTitle}>{selectedProduct.title}</Text>
              
              {/* Categoria e Avaliação */}
              <View style={styles.modalInfoRow}>
                <Text style={styles.categoryText}>{selectedProduct.category.toUpperCase()}</Text>
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingText}>★ {selectedProduct.rating.rate} ({selectedProduct.rating.count})</Text>
                </View>
              </View>

              {/* Preço Grande */}
              <Text style={styles.modalPrice}>R$ {selectedProduct.price.toFixed(2)}</Text>

              <View style={styles.divider} />

              {/* Descrição Completa */}
              <Text style={styles.sectionTitle}>Descrição Detalhada</Text>
              <Text style={styles.modalDescription}>
                {selectedProduct.description}
              </Text>

              {/* Botão de Ação no Modal */}
              <TouchableOpacity 
                style={styles.modalAddButton}
                onPress={() => Alert.alert("Sucesso", "Item adicionado ao carrinho!")}
              >
                <Text style={styles.modalAddButtonText}>ADICIONAR AO CARRINHO</Text>
              </TouchableOpacity>

            </ScrollView>
          </View>
        )}
      </Modal>

    </View>
  );
}

// --- ESTILIZAÇÃO ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0E0E0', 
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5DC',
  },
  
  // Header
  header: {
    backgroundColor: '#004E64', 
    paddingTop: 45, 
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 8, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
  },
  headerTopRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 28,
    color: '#F5F5DC', 
    fontWeight: 'bold',
    fontFamily: 'serif', 
    fontStyle: 'italic', 
    flex: 1, 
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#B0C4DE',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 0,
  },
  headerIcon: {
    width: 26,
    height: 26,
    tintColor: '#F5F5DC',
  },

  // Lista e Card
  listContent: {
    padding: 15,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#F5F5DC', 
    borderRadius: 10,
    marginBottom: 20,
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    borderWidth: 1,
    borderColor: '#D3D3C0', 
  },
  productImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#FFFFFF', 
    borderRadius: 5,
    marginBottom: 12,
  },
  textContainer: {
    gap: 4,
  },
  categoryText: {
    fontSize: 10,
    color: '#004E64',
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  titleText: {
    fontSize: 18,
    color: '#2F2F2F',
    fontFamily: 'serif',
    fontWeight: '600',
    marginBottom: 4,
  },
  descriptionText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  ratingContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#EAE8D5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 10,
  },
  ratingText: {
    fontSize: 12,
    color: '#555',
    fontWeight: 'bold',
  },
  priceRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginTop: 5,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0D0', 
  },
  priceText: {
    fontSize: 22,
    color: '#004E64', 
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  addButton: {
    backgroundColor: '#004E64', 
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20, 
    elevation: 2,
  },
  addButtonText: {
    color: '#F5F5DC', 
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },

  // --- ESTILOS DO MODAL ---
  modalContainer: {
    flex: 1,
    backgroundColor: '#F5F5DC',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.1)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeIcon: {
    width: 22,
    height: 22,
    tintColor: '#333',
  },
  modalContent: {
    padding: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },
  modalImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#004E64',
    fontFamily: 'serif',
    fontStyle: 'italic',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalInfoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginBottom: 20,
  },
  modalPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#004E64',
    textAlign: 'center',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#D3D3C0',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    fontFamily: 'serif',
  },
  modalDescription: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    textAlign: 'justify',
    marginBottom: 30,
  },
  modalAddButton: {
    backgroundColor: '#004E64',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 5,
  },
  modalAddButtonText: {
    color: '#F5F5DC',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});