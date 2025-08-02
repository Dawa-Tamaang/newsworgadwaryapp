import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import AppBar from '@/components/AppBar'
import { faqsLists } from '@/constants/faqsList'

const Faqs = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f6fb', paddingHorizontal: 16 }} className="pt-12">
      <ScrollView showsVerticalScrollIndicator= {false}>
        <AppBar />
        <View className="ml-3 pt-4 mb-5">
          <Text className="items-start text-5xl font-normal pb-3 leading-[3.5rem]">
            Frequently Asked Questions
          </Text>
          {faqsLists.map((faqlists) => (
            <View key={faqlists.id} className="pb-2">
              <Text className="font-bold text-lg pb-2">{faqlists.title}</Text>
              <Text className="text-xl pb-2">{faqlists.subtitle}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Faqs
