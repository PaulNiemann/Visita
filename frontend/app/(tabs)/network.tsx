import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


const network = () => {
  return (
      <View style = {styles.page}>
        <Text style = {styles.header}>network</Text>
      </View>
    )
  }
  
export default network

const styles = StyleSheet.create({
page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
},
header: {
    fontSize: 30
}
})