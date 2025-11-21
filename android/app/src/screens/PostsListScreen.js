import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Text, Searchbar, ActivityIndicator, Card } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsAndUsers } from '../store/slices/forumSlice';
import { useFocusEffect } from '@react-navigation/native';

export default function PostsListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { posts, users, loading } = useSelector(state => state.forum);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);

  const usersMap = React.useMemo(() => {
    const map = {};
    users.forEach(u => (map[u.id] = u));
    return map;
  }, [users]);

  useFocusEffect(
    useCallback(() => {
      if(posts.length === 0) dispatch(fetchPostsAndUsers());
    }, [dispatch, posts.length])
  );

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts);
      return;
    }
    const lowerQuery = searchQuery.toLowerCase();
    const result = posts.filter(post => {
      const user = usersMap[post.userId];
      return (
        post.title.toLowerCase().includes(lowerQuery) ||
        (user?.username.toLowerCase().includes(lowerQuery))
      );
    });
    setFilteredPosts(result);
  }, [searchQuery, posts, usersMap]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating size="large" />
      </View>
    );
  }

  const renderItem = ({ item }) => {
    const user = usersMap[item.userId];
    return (
      <Card style={styles.card} onPress={() => navigation.navigate('PostDetail', { postId: item.id })}>
        <Card.Content>
          <Text variant="titleMedium" style={{ marginBottom: 4 }}>{item.title}</Text>
          <TouchableOpacity onPress={(e) => {
            e.stopPropagation();
            navigation.navigate('UserDetail', { userId: item.userId });
          }}>
            <Text style={styles.username}>@{user?.username || 'unknown'}</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search posts by title or username"
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.search}
      />
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, padding: 10, backgroundColor: '#fff'},
  search: {marginBottom: 10},
  card: { marginVertical: 6 },
  username: { color: '#6200ee', fontWeight: 'bold' },
  center: {flex:1, justifyContent: 'center', alignItems: 'center'},
});