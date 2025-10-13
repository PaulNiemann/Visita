import { Stack } from 'expo-router'
import React from 'react'


const RootLayout = () => {
  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options = {{headerShown: false}}></Stack.Screen>
      <Stack.Screen name="(tabs)" options = {{headerShown: false}}></Stack.Screen>
    </Stack>
  )
}

export default RootLayout