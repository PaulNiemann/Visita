import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const index = () => {
  return (
    <View style = {styles.page}>
      <Link style = {styles.header} href="/(tabs)/network">Start</Link>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    fontSize: 30,
  }
})