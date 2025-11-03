// ProductGrid.tsx (Example Parent Component)
import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { ProductCard } from './ProductCard';
import { Product } from '../data/products'; // Import your Product type

// Mock data for the grid (you should load this from '../data/products')
const mockProducts: Product[] = [
    { id: 1, name: 'T-Shirt', price: 25.00, image: 'https://via.placeholder.com/100', category: 'Apparel', description: 'Classic cotton crew neck shirt.' },
    { id: 2, name: 'Mug', price: 12.50, image: 'https://via.placeholder.com/100', category: 'Home Goods', description: 'Insulated ceramic mug.' },
    { id: 3, name: 'Keyboard', price: 79.99, image: 'https://via.placeholder.com/100', category: 'Electronics', description: 'Mechanical gaming keyboard.' },
    { id: 4, name: 'Notebook', price: 4.99, image: 'https://via.placeholder.com/100', category: 'Stationery', description: 'A4 lined notebook.' },
    // ... more products
];

export const ProductGrid: React.FC = () => {
  return (
    <View style={gridStyles.container}>
      <FlatList
        data={mockProducts}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // Set the number of columns for the grid
        contentContainerStyle={gridStyles.listContent}
      />
    </View>
  );
};

const gridStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 4,
    },
    listContent: {
        justifyContent: 'space-around',
    },
});