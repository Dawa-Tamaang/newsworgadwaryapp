import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import AppBar from '@/components/AppBar'
import { CategoryaListInfo } from '@/constants/categoryaInformationList'

const Categoryai = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }} className="pt-12">
        <ScrollView showsVerticalScrollIndicator= {false}>
            <AppBar />
            <View className='ml-3 pt-4 mb-5'>
                <Text className='items-start text-5xl font-normal'>
                    Two-wheelers
                    {'\n'}
                    <Text className='text-base' style={{ fontSize: 18,paddingTop: 12 }}>
                        (Motercycle, Scooter or Moped)
                    </Text>
                </Text>
            </View>
            <View className="flex-col">
            {CategoryaListInfo.map((item) => (
                <View key={item.id} className='border-2 border-gray-300 mb-3 rounded-2xl'>
                    <View className='p-2'>
                        <View className='flex flex-row justify-between '>
                            <Text className='text-xl font-bold text-black my-3 mx-3'>
                            {item.title}
                            </Text>
                            <Text className='text-xl font-bold text-black my-3 mx-3'>
                            {item.marks}
                            </Text>
                        </View>
                        <View
                            style={{
                            borderBottomColor: '#eeeeee',
                            borderBottomWidth: 1,
                            marginVertical: 7,
                            paddingHorizontal: 40,
                            }}
                        />
                        <Text className='text-xl font-bold text-black my-3 mx-3'>
                            {item.first}
                        </Text>
                        {item.firstoption && item.firstoption.map((option, index) => (
                            <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
                        ))}
                        <Text className='text-xl font-bold text-black my-3 mx-3'>
                            {item.second}
                        </Text>
                        {item.secondoption && item.secondoption.map((option, index) => (
                            <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
                        ))}
                    </View>
                </View>
            ))}
            </View>
        </ScrollView>
    </SafeAreaView>
  )
}

export default Categoryai
