import { View, Text, SafeAreaView } from 'react-native';
import React from 'react';
import AppBar from '@/components/AppBar';

type Documents = {
  id: string;
  title: string;
};

const Document: Documents[] = [
  {
    id: "01",
    title: "Print of online filled form",
  },
  {
    id: "02",
    title: "Original and one photocopy of citizenship",
  },
  {
    id: "03",
    title: "Photocopy of your license (if you are adding up category)",
  },
  {
    id: "04",
    title: "Original blood group card (Also available at office)",
  },
  {
    id: "05",
    title: "Postage stamp of Rs. 10",
  },
  {
    id: "06",
    title: "In the case of color blindness, a letter of approval written by a doctor is required",
  },
];

const Requireddocuments = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }} className="pt-12">
      <AppBar />
      <View>
        <Text className='items-start text-5xl font-bold mb-4'>
          Required Documents
        </Text>
        <View className="flex-col">
          {Document.map((item) => (
            <View key={item.id} className='rounded-2xl border-2 border-gray-300 mb-3'>
              <Text className='text-xl font-medium text-black my-3 mx-3'>
                {item.title}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Requireddocuments;
