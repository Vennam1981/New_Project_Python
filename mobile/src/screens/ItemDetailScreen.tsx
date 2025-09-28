import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Text,
} from 'react-native-paper';
import {useRoute, RouteProp} from '@react-navigation/native';

interface Item {
  id: number;
  name: string;
  description?: string;
  price: number;
  category: string;
}

type RootStackParamList = {
  ItemDetail: {item: Item};
};

type ItemDetailScreenRouteProp = RouteProp<RootStackParamList, 'ItemDetail'>;

const ItemDetailScreen = (): JSX.Element => {
  const route = useRoute<ItemDetailScreenRouteProp>();
  const {item} = route.params;

  const handleEdit = () => {
    Alert.alert('Edit Item', 'Edit functionality coming soon!');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // Implement delete functionality
            Alert.alert('Success', 'Item deleted successfully!');
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Title style={styles.title}>{item.name}</Title>
            <Chip mode="outlined" style={styles.categoryChip}>
              {item.category}
            </Chip>
          </View>

          <Text style={styles.price}>${item.price.toFixed(2)}</Text>

          {item.description && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.descriptionLabel}>Description:</Text>
              <Paragraph style={styles.description}>
                {item.description}
              </Paragraph>
            </View>
          )}

          <View style={styles.detailsContainer}>
            <Text style={styles.detailLabel}>Item ID:</Text>
            <Text style={styles.detailValue}>{item.id}</Text>
          </View>

          <View style={styles.detailsContainer}>
            <Text style={styles.detailLabel}>Category:</Text>
            <Text style={styles.detailValue}>{item.category}</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title>Actions</Title>
          <View style={styles.buttonContainer}>
            <Button
              mode="contained"
              onPress={handleEdit}
              style={styles.button}
              icon="pencil">
              Edit Item
            </Button>
            <Button
              mode="outlined"
              onPress={handleDelete}
              style={styles.button}
              icon="delete"
              buttonColor="#ffebee"
              textColor="#d32f2f">
              Delete Item
            </Button>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    elevation: 4,
  },
  actionsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    flex: 1,
    fontSize: 24,
  },
  categoryChip: {
    marginLeft: 8,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 16,
  },
  descriptionContainer: {
    marginBottom: 16,
  },
  descriptionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  detailValue: {
    fontSize: 16,
    color: '#333',
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
  button: {
    marginVertical: 4,
  },
});

export default ItemDetailScreen;


