import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

import AntDesign from '@expo/vector-icons/AntDesign';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';


const TabsLayout = () => {

  const colorScheme = useColorScheme();
  
  return (
    
      <Tabs 
        screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors[colorScheme].tint,
        tabBarInactiveTintColor: Colors[colorScheme].tabIconDefault,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme].background,
        },
      }}
      >

        <Tabs.Screen name="contacts" options = {{
            headerShown: false,
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="book" color={color} size={size}></AntDesign>
            ),
          }}>
        </Tabs.Screen>

        <Tabs.Screen name="network" options = {{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
              <AntDesign name="deployment-unit" color={color} size={size}></AntDesign>
            ),
          }}>
        </Tabs.Screen>

        <Tabs.Screen name="profile" options = {{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
              <AntDesign name="idcard" color={color} size={size}></AntDesign>
            ),
          }}>
        </Tabs.Screen>

      </Tabs>
    )
  }
  
export default TabsLayout