import React, { useState, useRef } from 'react';
import { Text, Image, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Product } from '../data/products'; // Assuming this path is correct

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  // Animated value for rotation
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Function to start the flip animation
  const flipCard = () => {
    // Determine the target rotation value (0 for front, 180 for back)
    const toValue = isFlipped ? 0 : 1;

    Animated.spring(rotateAnim, {
      toValue,
      friction: 8, // Controls the bounciness/speed
      tension: 10,
      useNativeDriver: true, // Use native thread for better performance
    }).start(() => {
      // Toggle the state after the animation completes
      setIsFlipped(!isFlipped);
    });
  };

  // Interpolate the Animated value (0 to 1) into degrees (0deg to 180deg)
  const frontInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  // Styles for the animated card faces
  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }]
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }]
  };
  
  
    return (
      <TouchableOpacity 
        style={styles.cardContainer} 
        onPress={flipCard} 
        activeOpacity={1} // Prevents default opacity change on touch
      >
        {/* FRONT FACE */}
        <Animated.View style={[styles.cardFace, styles.front, frontAnimatedStyle]}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        </Animated.View>

        {/* BACK FACE */}
        <Animated.View style={[styles.cardFace, styles.back, backAnimatedStyle]}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.description}>{product.description}</Text>
        </Animated.View>
      </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
  // The outer container for the card, providing perspective
  cardContainer: {
    width: 150,
    height: 200,
    margin: 10,
    // Add perspective for 3D effect (must be on the parent of the animating view)
    // Note: Perspective often works best on a parent container for rotation.
    // However, for simplicity, we handle it via transform style
  },
  // Base style for both front and back faces
  cardFace: {
    backgroundColor: '#d3ebfaff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#838383ff',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    position: 'absolute', // Ensures both faces occupy the same space
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden', // Hides the face when it's rotated 180 degrees
  },
  front: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: {
    justifyContent: 'center',
    alignItems: 'center',
    // The back face should start rotated 180deg when the component mounts
    // We handle the initial rotation via the backInterpolate output range
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: '#888',
  },
  category: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
  },
});