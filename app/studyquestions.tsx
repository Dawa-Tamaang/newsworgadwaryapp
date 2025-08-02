import { View, Text, SafeAreaView, ScrollView, ImageSourcePropType, Image, Pressable } from 'react-native'
import React, { useState } from 'react'
import AppBar from '@/components/AppBar'
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
type CategoryItem = {
    id: string;
    image: ImageSourcePropType;
    title: string;
    subtitle: string;
  };
  
  const Category: CategoryItem[] = [
    {
      id: "categoryB",
      image: require("../assets/images/car.png"),
      title: "category b",
      subtitle: "Cars & Light Trucks",
    },
    {
      id: "categoryA",
      image: require("../assets/images/bike.png"),
      title: "category a & k",
      subtitle: "Bikes & Scooters",
    },
  ];
const Studyquestions = () => {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const router = useRouter();
    const handleCategoryPress = (categoryId: string) => {
        setSelectedCategory(categoryId);
      
        // Navigate to different pages based on selected category
        // if (categoryId === 'writtenExamTest') {
        //   router.push('../examtest'); // Ensure 'examTest.tsx' exists in 'app' folder
        // } else 
        if (categoryId === 'categoryB') {
          router.push('../categoryb'); // Ensure 'examTest.tsx' exists in 'app' folder
        } else if (categoryId === 'categoryA') {
          router.push('../categorya'); // Ensure 'VisionTest.tsx' exists
        } 
      };

    const renderCategory = ({ item }: { item: CategoryItem }) => (
        <Pressable onPress={() => handleCategoryPress(item.id)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'column' }}>
                    <Text
                    style={{
                        fontSize: 24, 
                        textTransform: 'uppercase', 
                        fontWeight: '500',
                        color: selectedCategory === item.id ? '#ffffff' : '#2563eb' // Use conditional color
                    }}
                    >
                    {item.title}
                    </Text>
                    <Text
                    style={{
                        fontSize: 18, 
                        color: selectedCategory === item.id ? '#eeeeee' : '#9ca3af', 
                        marginBottom: 8
                    }}
                    >
                    {item.subtitle}
                    </Text>
                    <Ionicons 
                    name={"arrow-forward-outline"} 
                    size={24} 
                    color={selectedCategory === item.id ? '#ffffff' : '#2563eb'} // Use conditional color for icon
                    />
                </View>
                <Image 
                    source={item.image}
                    style={{ width: 100, height: 100 }} // Adjust width and height as needed
                    resizeMode="contain"
                />
            </View>
        </Pressable>
    );
      
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }} className="pt-12">
        <ScrollView showsVerticalScrollIndicator= {false}>
            <AppBar />
            <View className='ml-3 pt-4 mb-5'>
                <Text className='items-start text-5xl font-normal leading-[3.5rem]'>
                Select your exam preference
                </Text>
            </View>
            {Category.map((category) => (
            <View key={category.id} className={`w-full h-40 ${selectedCategory === category.id ? "bg-blue-700" : "bg-blue-50"}   rounded-lg mt-8`}>
              <View className='flex flex-row px-4 py-6 justify-between'>
                  <View className="flex-1">
                  {renderCategory({ item: category })}
                  </View>
              </View>
            </View>
        ))}
        </ScrollView>
    </SafeAreaView>
  )
}

export default Studyquestions