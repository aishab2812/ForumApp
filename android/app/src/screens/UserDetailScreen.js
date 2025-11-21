import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Linking } from 'react-native';
import { Text, Card, ActivityIndicator, Divider } from 'react-native-paper';
import { useSelector } from 'react-redux';
import api from '../api/apiClient';

export default function UserDetailScreen({ route, navigation }) {
  const { userId } = route.params;
  const usersFromStore = useSelector(state => state.forum.users);
  const [user, setUser] = useState(() => usersFromStore.find(u => u.id === userId));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: user?.username || 'User Details' });
  }, [user, navigation]);

  useEffect(() => {
    if (!user) {
      setLoading(true);
      api.getUserById(userId)
        .then(res => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
  }, [userId, user]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating size="large" />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>User not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall">{user.username}</Text>
          <Divider style={{ marginVertical: 10 }} />
          <Text><Text style={styles.label}>Full Name: </Text>{user.name}</Text>
          <Text><Text style={styles.label}>Email: </Text>{user.email}</Text>
          <Text style={styles.link} onPress={() => Linking.openURL(`http://${user.website}`)}>
            <Text style={styles.label}>Website: </Text>{user.website}
          </Text>
          <Divider style={{ marginVertical: 10 }} />
          <Text variant="titleMedium">Company Details</Text>
          <Text><Text style={styles.label}>Name: </Text>{user.company.name}</Text>
          <Text><Text style={styles.label}>Catch Phrase: </Text>{user.company.catchPhrase}</Text>
          <Text><Text style={styles.label}>BS: </Text>{user.company.bs}</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: 10, backgroundColor:'#fff' },
  card: { padding: 10 },
  label: { fontWeight: '700' },
  link: { color: '#6200ee', marginTop: 4 },
  center: { flex:1, justifyContent: 'center', alignItems: 'center' },
});