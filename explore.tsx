import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

type MenuCardProps = {
  name: string;
  price: number | string;
  details?: string;
};

export default function MenuCard({
  name,
  price,
  details,
}: MenuCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>
        {name}
      </Text>

      <Text>Rs. {price}</Text>

      <Text>
        {details || 'No details yet'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});