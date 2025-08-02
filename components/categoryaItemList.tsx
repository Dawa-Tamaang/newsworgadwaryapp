import { View, Text } from 'react-native';
import React from 'react';
import { CategoryaList } from '../constants/categoryaQuestion';

interface CategoryaItemListProps {
  data: CategoryaList;
}

const CategoryaItemList: React.FC<CategoryaItemListProps> = ({ data }) => {
  return (
    <View
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 12,
        marginVertical: 16,
        marginHorizontal: 12,
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'black' }}>
        {data.title}
      </Text>
      {data.option.map((item, index) => (
        <View
          key={index}
          style={{
            borderRadius: 20,
            borderWidth: 1,
            borderColor: 'gray',
            margin: 12,
            padding: 12,
            backgroundColor: index + 1 === data.correct ? '#d1fae5' : '#ffffff', 
          }}
        >
          <Text style={{ fontWeight: 'bold', color: index + 1 === data.correct ? 'green' : 'black' }}>
            {item}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default CategoryaItemList;
