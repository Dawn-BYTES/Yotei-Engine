import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';

import { Stack } from 'expo-router'
import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import { Colors } from "../constants/Colors"
import { StatusBar } from 'expo-status-bar'
import { UserProvider } from '../contexts/UserContext'

const RootLayout = () => {
  const colorscheme = useColorScheme()
  const theme = Colors[colorscheme] ?? Colors.light
  
  return (
    <UserProvider>
    <StatusBar style="auto" />
      <Stack screenOptions={{contentStyle: { backgroundColor: '#fff'},
       headerStyle: { backgroundColor: theme.navbackground },
       headerTintColor: theme.title, 
       }}>
        <Stack.Screen name="index" options={{ title: 'Home', headerBackVisible: false,}} />
        <Stack.Screen name="(auth)" options={{ headerShown: false}} />
        <Stack.Screen name="(dashboard)" options={{ headerShown: false}} />
      </Stack>
      </UserProvider> 
  )
}

export default RootLayout

const styles = StyleSheet.create({})