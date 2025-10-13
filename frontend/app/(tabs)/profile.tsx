import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


const profile = () => {
  return (
      <View style = {styles.page}>
        <Text style = {styles.header}>profile</Text>
      </View>
    )
  }
  
export default profile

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