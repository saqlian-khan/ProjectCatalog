import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet, SafeAreaView } from 'react-native';
import Fuse from 'fuse.js';
import { products, Product } from '../../data/products';
import { ProductCard } from '../../components/ProductCard';
import { SearchBar } from '../../components/SearchBar';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const fuse = useMemo(() => {
    return new Fuse(products, {
      keys: ['name', 'category'],
      threshold: 0.3, // Adjust for fuzziness
    });
  }, []);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    return fuse.search(searchQuery).map(result => result.item);
  }, [searchQuery, fuse]);

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard product={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search products by name or category..."
      />
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.list}
        style={styles.flatList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    backgroundColor: '#ffffffff',
  },
  list: {
    padding: 0,
  },
  flatList: {
    alignSelf: 'center',
  },
});
