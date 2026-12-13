import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
const menuItems = [
  { id: '1', name: 'Beef Burger', price: 280 },
  { id: '2', name: 'Chicken Pizza', price: 350 },
  { id: '3', name: 'Club Sandwich', price: 220 },
  { id: '4', name: 'Loaded Fries', price: 180 },
  { id: '5', name: 'Chicken Wrap', price: 200 },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Bite Boulevard Cafe
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <Text>Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text>No items found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#eeeeee',
    borderRadius: 8,
  },
});