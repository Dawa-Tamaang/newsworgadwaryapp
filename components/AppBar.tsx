import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
const AppBar = () => {
  const navigation = useNavigation();
  return (
    <View className='my-3'>
        <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name={"chevron-back-outline"} size={18} color={"#000000"}/>
        </Pressable>
    </View>
  )
}

export default AppBar