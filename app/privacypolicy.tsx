import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'

const PrivacyPolicy = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
        <View className="items-center bg-[#2563eb] pt-4 pb-4">
            <Text className="text-white text-2xl font-bold text-center">
                Privacy Policy
            </Text>
        </View>
        <ScrollView
                contentContainerStyle={{ paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
              >
        </ScrollView>
    </SafeAreaView>
  )
}

export default PrivacyPolicy