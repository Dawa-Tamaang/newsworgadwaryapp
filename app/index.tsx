import { View, Text, Image } from 'react-native';
import React from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Button from '@/components/Button';
import { router } from 'expo-router';
const Welcome = () => {
  return (
    <View className='bg-white gap-4 p-4 w-full flex-1 justify-center items-center'>
      <Image 
      source={require('../assets/images/onboarding.png')} 
      style={{ width: '100%', height: 200 }} 
      resizeMode="cover"
      />
      <Animated.View 
        className="w-full" 
        entering={FadeInDown.duration(300).delay(200).springify()}>
        <Text 
          className='text-5xl text-center leading-[3.5rem]' 
          style={{ fontFamily: "BarlowBold" }}>
          Discover and improve your skills.
        </Text>
      </Animated.View>

      <Animated.View 
        className="w-full" 
        entering={FadeInDown.duration(300).delay(400).springify()}>
        <Text 
          className='text-xl text-center leading-[2rem]' 
          style={{ fontFamily: "BarlowBold" }}>
          Learn everything you need to know about Nepal's driving license.
        </Text>
      </Animated.View>

      <Animated.View 
  className="items-center bg-blue-700 rounded-3xl py-5 w-3/4" 
   // Add this line
  entering={FadeInDown.duration(300).delay(600).springify()}>
  <Button title='Get Started' action={() => router.push("/(tabs)")}/>
</Animated.View>

    </View>
  );
};

export default Welcome;
