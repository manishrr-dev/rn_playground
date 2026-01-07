import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import React, { useState } from 'react';

const Home = () => {
  const initialMockData = Array.from({ length: 10 }, (_, index) => ({
    id: Math.random() * 1000000,
    name: `Item ${index}`,
  }));
  const [mockData, setMockData] = useState(initialMockData);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const renderItem = ({ item }: { item: { id: number; name: string } }) => {
    return (
      <View style={styles.itemContainer}>
        <Text>{item.name}</Text>
      </View>
    );
  };

  const getItemLayout = (_: any, index: number) => ({
    length: 100,
    offset: 100 * index,
    index,
  });

  const keyExtractor = (item: { id: number }) => item.id.toString();

  return (
    <View style={styles.container}>
      <FlatList
        removeClippedSubviews={true}
        getItemLayout={getItemLayout}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={() => <Text>Header</Text>}
        ListFooterComponent={() => <Text>Footer</Text>}
        ListEmptyComponent={() => <Text>No data</Text>}
        data={mockData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    width: '100%',
  },
  itemContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 16,
    height: 100,
    width: '100%',
  },
});

export default Home;
