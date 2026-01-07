import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAppStore } from '../stores/zustandStorage';
import { useNavigation } from '@react-navigation/native';

export const DetailsCard = ({
  name,
  price,
  currency,
  available,
  onPressAddToCart,
  image,
}: any) => {
  return (
    <View style={styles.cartDetailsBox}>
      <Image
        source={{ uri: image }}
        style={styles.cartDetailsImage}
        resizeMode="contain"
      />
      <View style={styles.cartDetailsTextContainer}>
        <Text>{name}</Text>
        <Text>
          {currency} {price}
        </Text>
      </View>
      <Pressable
        style={[styles.cartDetailsButton, { opacity: available ? 1 : 0.5 }]}
        // available is true so opp of that
        disabled={!available}
        onPress={onPressAddToCart}
      >
        <Text>Add to cart</Text>
      </Pressable>
    </View>
  );
};

const Home = () => {
  const [jsonCartData, setJsonCartData] = useState([]);
  const { cart, addToCart } = useAppStore();
  const navigation = useNavigation();

  const navigateToCart = () => {
    navigation.navigate('cart');
  };

  const fetchJsonOfCart = async () => {
    const payload = await axios.get('https://tinyurl.com/products-json');
    setJsonCartData(payload.data?.products);
  };

  useEffect(() => {
    fetchJsonOfCart();
  }, []);

  const renderItems = ({ item }: any) => {
    const { id, name, price, currency, image, available } = item;
    const payload = {
      id,
      name,
      price,
      currency,
      quantity: 1,
    };

    const onPressAddToCart = () => {
      addToCart(payload);
      console.log(cart);
    };

    return (
      <DetailsCard
        id={id}
        name={name}
        price={price}
        currency={currency}
        image={image}
        available={available}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.navCartButton} onPress={navigateToCart}>
        <Text>Cart Page</Text>
      </Pressable>
      <Text>Home</Text>
      <FlatList
        keyExtractor={(item: any, index) => `${item?.id}`}
        data={jsonCartData}
        renderItem={renderItems}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cartDetailsBox: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    height: 100,
    width: '100%',
    marginVertical: 10,
    flexDirection: 'row',
  },
  cartDetailsTextContainer: {
    margin: 10,
  },
  cartDetailsImage: {
    width: 50,
    height: 100,
    margin: 10,
  },
  cartDetailsButton: {
    marginHorizontal: 5,
    borderWidth: 1,
    padding: 2,
  },
  navCartButton: {
    width: 100,
    marginHorizontal: 5,
    borderWidth: 1,
    padding: 2,
  },
});

export default Home;
