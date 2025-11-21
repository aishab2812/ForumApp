import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PostsListScreen from '../screens/PostsListScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import UserDetailScreen from '../screens/UserDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="PostsList">
      <Stack.Screen name="PostsList" component={PostsListScreen} options={{ title: 'Forum Posts' }} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: 'Post Details' }} />
      <Stack.Screen name="UserDetail" component={UserDetailScreen} options={{ title: 'User Details' }} />
    </Stack.Navigator>
  );
}