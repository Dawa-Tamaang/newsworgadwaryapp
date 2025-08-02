import { ImageSourcePropType, FlatList, View, Image, Dimensions, Text } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

type ImageItem = {
  id: string;
  image: ImageSourcePropType;
};

const Carousel: React.FC = () => {
  const flatlistRef = useRef<FlatList<ImageItem>>(null);
  const screenWidth = Dimensions.get("window").width;
  const [activeIndex, setActiveIndex] = useState(0);

  const images: ImageItem[] = [
    {
      id: "01",
      image: require("../assets/images/slider1.jpg"),
    },
    {
      id: "02",
      image: require("../assets/images/slider2.jpg"),
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (activeIndex === images.length - 1) {
        flatlistRef.current?.scrollToIndex({
          index: 0,
          animated: true,
        });
        setActiveIndex(0);
      } else {
        flatlistRef.current?.scrollToIndex({
          index: activeIndex + 1,
          animated: true,
        });
        setActiveIndex((prevIndex) => prevIndex + 1);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const renderItem = ({ item }: { item: ImageItem }) => {
    return (
      <View>
        <Image source={item.image} style={{ height: 200, width: screenWidth }} />
      </View>
    );
  };

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / screenWidth);
    setActiveIndex(index);
  };

  const renderDotIndicators = () => {
    return images.map((dot, index) => (
      <View
        key={index}
        style={{
          height: 10,
          width: 10,
          borderRadius: 5,
          backgroundColor: activeIndex === index ? '#2563eb' : 'gray',
          marginHorizontal: 5,
        }}
      />
    ));
  };

  return (
    <View>
      <FlatList
        data={images}
        ref={flatlistRef}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        {renderDotIndicators()}
      </View>
    </View>
  );
};

export default Carousel;
