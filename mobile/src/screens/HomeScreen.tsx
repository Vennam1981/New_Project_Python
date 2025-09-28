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
  FAB,
  Text,
} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';

const HomeScreen = (): JSX.Element => {
  const navigation = useNavigation();

  const handleViewItems = () => {
    navigation.navigate('Items' as never);
  };

  const handleViewProfile = () => {
    navigation.navigate('Profile' as never);
  };

  const handleApiTest = async () => {
    try {
      const response = await fetch('http://localhost:8000/health');
      const data = await response.json();
      Alert.alert('API Test', `Status: ${data.status}`);
    } catch (error) {
      Alert.alert('API Test', 'Failed to connect to API');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>Welcome to MyProject</Title>
            <Paragraph>
              This is a React Native mobile app connected to a FastAPI backend.
            </Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Quick Actions</Title>
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={handleViewItems}
                style={styles.button}>
                View Items
              </Button>
              <Button
                mode="outlined"
                onPress={handleViewProfile}
                style={styles.button}>
                Profile
              </Button>
              <Button
                mode="text"
                onPress={handleApiTest}
                style={styles.button}>
                Test API Connection
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Features</Title>
            <Text>• FastAPI Backend</Text>
            <Text>• React Native Mobile App</Text>
            <Text>• RESTful API</Text>
            <Text>• Modern UI with React Native Paper</Text>
            <Text>• Navigation</Text>
            <Text>• State Management</Text>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={handleViewItems}
        label="Add Item"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 4,
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
  button: {
    marginVertical: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default HomeScreen;


