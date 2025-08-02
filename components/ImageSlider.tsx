// import React from 'react';
// import { View } from 'react-native';
// import Carousel, { ParallaxImage, AdditionalParallaxProps } from 'react-native-snap-carousel';
// import { sliderImages } from '@/constants';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// interface ItemCardProps {
//   item: { uri: string }; // Adjust based on the actual type of sliderImages
//   index: number;
//   parallaxProps?: AdditionalParallaxProps;
// }

// const ItemCard: React.FC<ItemCardProps> = ({ item, parallaxProps }) => {
//   return (
//     <View style={{ width: wp('90%'), height: hp('25%'), borderRadius: 30 }}>
//       <ParallaxImage
//         source={{ uri: item.uri }}
//         containerStyle={{ borderRadius: 30, flex: 1 }}
//         style={{ resizeMode: 'cover', borderRadius: 30 }}
//         parallaxFactor={0.4}
//         {...parallaxProps}
//       />
//     </View>
//   );
// };

// const ImageSlider: React.FC = () => {
//   return (
//     <Carousel
//       data={sliderImages}
//       loop={true}
//       autoplay={true}
//       renderItem={({ item, index }, parallaxProps) => (
//         <ItemCard item={item} index={index} parallaxProps={parallaxProps} />
//       )}
//       hasParallaxImages={true}
//       sliderWidth={wp('100%')}
//       firstItem={1}
//       autoplayInterval={2000}
//       itemWidth={wp('90%')}
//       slideStyle={{ display: 'flex', alignItems: 'center' }}
//     />
//   );
// };

// export default ImageSlider;
