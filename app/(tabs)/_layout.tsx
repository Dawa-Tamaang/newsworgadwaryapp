import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from '@/hooks/useColorScheme';
import { TabBar } from '@/components/TabBar'; 

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <TabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home" }} // Title for HomeScreen
      />
      <Tabs.Screen
        name="exam"
        options={{ title: "Exam" }} // Title for Exam screen
      />
      <Tabs.Screen
        name="setting"
        options={{ title: "Setting" }} // Title for Exam screen
      />
      
    </Tabs>
  );
}
