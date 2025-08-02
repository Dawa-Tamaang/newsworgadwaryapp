import { SafeAreaView, View, Text, ScrollView, Image } from 'react-native';
import React from 'react';
import { VisionTestImagesData, VisionTestImage } from '../constants/VisionTestImages';

interface VisionItemProps {
  data: VisionTestImage;
}

const VisionTest: React.FC = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }} className="pt-9">
      <ScrollView  showsVerticalScrollIndicator= {false}>
        <Text style={{ marginVertical: 10, fontSize: 16, fontWeight: 'bold' }}>
          Color Vision Test
        </Text>
        <View className="mt-5">
          {/* Render items in a normal View */}
          <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {VisionTestImagesData.map((item) => (
              <View key={item.id} style={{ marginVertical: 20, }}>
                <View className='border border-gray-400 rounded-full'>
                  <Image className='p-2' style={{ width: 120, height: 120,padding: 3 }} source={item.img} />
                </View>
                
                <Text style={{ marginTop: 10, fontWeight: 'bold', color: '#000000' }}>
                  {item.option}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default VisionTest;
