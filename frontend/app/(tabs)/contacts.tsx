import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


const contacts = () => {
  return (
      <View style = {styles.page}>
        <Text style = {styles.header}>contacts</Text>
      </View>
    )
  }
  
export default contacts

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