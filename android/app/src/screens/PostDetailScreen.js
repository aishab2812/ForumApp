import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ActivityIndicator, Divider } from 'react-native-paper';
import api from '../api/apiClient';
import { useSelector } from 'react-redux';

export default function PostDetailScreen({ route, navigation }) {
  const { postId } = route.params;
  const { posts, users } = useSelector(state => state.forum);
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(true);

  const post = posts.find(p => p.id === postId);
  const user = users.find(u => u.id === post?.userId);

  useEffect(() => {
    navigation.setOptions({ title: post?.title || 'Post Details' });
  }, [post, navigation]);

  useEffect(() => {
    let isMounted = true;
    setLoadingComments(true);
    api.getCommentsByPostId(postId)
      .then(res => {
        if (isMounted) {
          setComments(res.data);
        }
      })
      .catch(() => {
        if (isMounted) setComments([]);
      })
      .finally(() => {
        if (isMounted) setLoadingComments(false);
      });
    return () => { isMounted = false; };
  }, [postId]);

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>Post not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge">{post.title}</Text>
          <Text
            style={styles.username}
            onPress={() => user && navigation.navigate('UserDetail', { userId: user.id })}
          >
            @{user?.username || 'unknown'}
          </Text>
          <Divider style={{marginVertical:10}} />
          <Text>{post.body}</Text>
        </Card.Content>
      </Card>

      <Text variant="titleMedium" style={{ marginVertical: 10, marginLeft: 4 }}>Comments</Text>

      {loadingComments ? (
        <ActivityIndicator animating size="large" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Card style={styles.commentCard}>
              <Card.Content>
                <Text variant="titleMedium" style={{fontWeight: '600'}}>{item.name}</Text>
                <Text>{item.body}</Text>
                <Text style={styles.commentEmail}>{item.email}</Text>
              </Card.Content>
            </Card>
          )}
          scrollEnabled={false}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  card: { marginBottom: 15 },
  username: { color: '#6200ee', marginTop: 6 },
  commentCard: { marginBottom: 10 },
  commentEmail: { marginTop: 8, fontStyle: 'italic', color: '#555' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});