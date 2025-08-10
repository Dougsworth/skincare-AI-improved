import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  rating: number;
  price: string;
  inStock: boolean;
}

const ProductsScreen = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products: Product[] = [
    {
      id: 1,
      name: 'Gentle Foaming Cleanser',
      brand: 'CeraVe',
      category: 'Cleansers',
      rating: 4.5,
      price: '$12.99',
      inStock: true,
    },
    {
      id: 2,
      name: 'Vitamin C Serum',
      brand: 'The Ordinary',
      category: 'Serums',
      rating: 4.3,
      price: '$8.50',
      inStock: true,
    },
    {
      id: 3,
      name: 'Daily Moisturizer',
      brand: 'Neutrogena',
      category: 'Moisturizers',
      rating: 4.2,
      price: '$15.99',
      inStock: false,
    },
    {
      id: 4,
      name: 'Sunscreen SPF 50',
      brand: 'La Roche Posay',
      category: 'Sunscreen',
      rating: 4.8,
      price: '$22.99',
      inStock: true,
    },
    {
      id: 5,
      name: 'Retinol Serum 0.5%',
      brand: 'Paula\'s Choice',
      category: 'Serums',
      rating: 4.6,
      price: '$29.99',
      inStock: true,
    },
    {
      id: 6,
      name: 'Hydrating Toner',
      brand: 'Pixi',
      category: 'Toners',
      rating: 4.1,
      price: '$18.00',
      inStock: true,
    },
  ];

  const categories = ['All', 'Cleansers', 'Serums', 'Moisturizers', 'Sunscreen', 'Toners'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const styles = createStyles(isDarkMode);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Icon key={`full-${i}`} name="star" size={14} color="#FFD700" />);
    }

    if (hasHalfStar) {
      stars.push(<Icon key="half" name="star-half" size={14} color="#FFD700" />);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Icon key={`empty-${i}`} name="star-border" size={14} color="#FFD700" />);
    }

    return stars;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color={isDarkMode ? '#cccccc' : '#666666'} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor={isDarkMode ? '#888888' : '#999999'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.selectedCategoryChip
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category && styles.selectedCategoryText
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.productsContainer}>
        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productBrand}>{product.brand}</Text>
                <View style={styles.ratingContainer}>
                  <View style={styles.starsContainer}>
                    {renderStars(product.rating)}
                  </View>
                  <Text style={styles.ratingText}>({product.rating})</Text>
                </View>
                <View style={styles.priceContainer}>
                  <Text style={styles.price}>{product.price}</Text>
                  <View style={[
                    styles.stockIndicator,
                    { backgroundColor: product.inStock ? '#4CAF50' : '#FF5722' }
                  ]}>
                    <Text style={styles.stockText}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity style={styles.addButton}>
                <Icon name="add" size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Icon name="search-off" size={48} color={isDarkMode ? '#666666' : '#cccccc'} />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or category filter</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const createStyles = (isDarkMode: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? '#121212' : '#f8f9fa',
    },
    searchContainer: {
      padding: 20,
      paddingBottom: 10,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 12,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    searchInput: {
      flex: 1,
      marginLeft: 10,
      fontSize: 16,
      color: isDarkMode ? '#ffffff' : '#333333',
    },
    categoriesContainer: {
      paddingHorizontal: 20,
      paddingBottom: 10,
    },
    categoryChip: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#e0e0e0',
      borderRadius: 20,
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginRight: 10,
    },
    selectedCategoryChip: {
      backgroundColor: '#FF6B9D',
    },
    categoryText: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
    },
    selectedCategoryText: {
      color: '#ffffff',
      fontWeight: '500',
    },
    productsContainer: {
      flex: 1,
    },
    productsGrid: {
      padding: 20,
      paddingTop: 10,
    },
    productCard: {
      backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    productInfo: {
      flex: 1,
    },
    productName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginBottom: 4,
    },
    productBrand: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
      marginBottom: 8,
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    starsContainer: {
      flexDirection: 'row',
      marginRight: 8,
    },
    ratingText: {
      fontSize: 12,
      color: isDarkMode ? '#cccccc' : '#666666',
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    price: {
      fontSize: 16,
      fontWeight: '700',
      color: '#FF6B9D',
    },
    stockIndicator: {
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    stockText: {
      fontSize: 10,
      color: '#ffffff',
      fontWeight: '500',
    },
    addButton: {
      backgroundColor: '#FF6B9D',
      borderRadius: 20,
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 12,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    },
    emptyText: {
      fontSize: 18,
      fontWeight: '600',
      color: isDarkMode ? '#ffffff' : '#333333',
      marginTop: 16,
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 14,
      color: isDarkMode ? '#cccccc' : '#666666',
      textAlign: 'center',
    },
  });

export default ProductsScreen;