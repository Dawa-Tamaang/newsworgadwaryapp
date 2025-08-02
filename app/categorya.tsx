import { View, Text, SafeAreaView, FlatList } from 'react-native';
import React from 'react';
import AppBar from '@/components/AppBar';
import { CategoryaListQuestion } from '../constants/categoryaQuestion';
import CategoryaItemList from '@/components/categoryaItemList';

const CategoryA = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f6fb', paddingHorizontal: 16 }} className="pt-12">
      {/* Move everything into the FlatList to avoid nested ScrollView */}
      <FlatList
        data={CategoryaListQuestion}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
        ListHeaderComponent={() => (
          <>
            <AppBar />
            <View className="ml-3 pt-4 mb-5">
              <Text className="items-start text-5xl font-normal leading-[3.5rem]">
                All Questions
              </Text>
            </View>
          </>
        )}
        renderItem={({ item, index }) => <CategoryaItemList data={item} />}
      />
    </SafeAreaView>
  );
};

export default CategoryA;
