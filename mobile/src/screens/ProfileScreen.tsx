import React, {useState} from 'react';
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
  TextInput,
  Avatar,
  List,
  Switch,
} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';

const ProfileScreen = (): JSX.Element => {
  const navigation = useNavigation();
  const [username, setUsername] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = () => {
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // Implement logout functionality
            Alert.alert('Success', 'Logged out successfully!');
          },
        },
      ],
    );
  };

  const handleApiTest = async () => {
    try {
      const response = await fetch('http://localhost:8000/users');
      const data = await response.json();
      Alert.alert('API Test', `Found ${data.length} users`);
    } catch (error) {
      Alert.alert('API Test', 'Failed to connect to API');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.profileCard}>
        <Card.Content style={styles.profileContent}>
          <Avatar.Text
            size={80}
            label={username.charAt(0).toUpperCase()}
            style={styles.avatar}
          />
          <Title style={styles.username}>{username}</Title>
          <Paragraph style={styles.email}>{email}</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Profile Information</Title>
          <TextInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            mode="outlined"
          />
          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            mode="outlined"
            keyboardType="email-address"
          />
          <Button
            mode="contained"
            onPress={handleSave}
            style={styles.saveButton}>
            Save Changes
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Settings</Title>
          <List.Item
            title="Notifications"
            description="Receive push notifications"
            right={() => (
              <Switch
                value={notifications}
                onValueChange={setNotifications}
              />
            )}
          />
          <List.Item
            title="Dark Mode"
            description="Use dark theme"
            right={() => (
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
              />
            )}
          />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Actions</Title>
          <Button
            mode="outlined"
            onPress={handleApiTest}
            style={styles.actionButton}
            icon="api">
            Test API Connection
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('Items' as never)}
            style={styles.actionButton}
            icon="package-variant">
            View Items
          </Button>
          <Button
            mode="outlined"
            onPress={handleLogout}
            style={styles.actionButton}
            icon="logout"
            buttonColor="#ffebee"
            textColor="#d32f2f">
            Logout
          </Button>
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
  profileCard: {
    margin: 16,
    elevation: 4,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    backgroundColor: '#6200ee',
    marginBottom: 16,
  },
  username: {
    fontSize: 24,
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  card: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 8,
  },
  actionButton: {
    marginVertical: 4,
  },
});

export default ProfileScreen;


