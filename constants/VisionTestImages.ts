// Define the type for each vision test image item
export interface VisionTestImage {
    id: number;
    img: any;
    option: string;
  }
  
  // Now export the VisionTestImagesData with the defined type
  export const VisionTestImagesData: VisionTestImage[] = [
    { id: 1, img: require('../assets/images/gif/3.gif'), option: 'Ans: 3' },
    { id: 2, img: require('../assets/images/gif/5.gif'), option: 'Ans: 4' },
    { id: 3, img: require('../assets/images/gif/6.gif'), option: 'Ans: 5' },
    { id: 4, img: require('../assets/images/gif/8.gif'), option: 'Ans: 8' },
    { id: 5, img: require('../assets/images/gif/12.gif'), option: 'Ans: 12' },
    { id: 6, img: require('../assets/images/gif/15.gif'), option: 'Ans: 15' },
    { id: 7, img: require('../assets/images/gif/26.gif'), option: 'Ans: 26' },
    { id: 8, img: require('../assets/images/gif/29.gif'), option: 'Ans: 29' },
    { id: 9, img: require('../assets/images/gif/42.gif'), option: 'Ans: 42' },
    { id: 10, img: require('../assets/images/gif/45.gif'), option: 'Ans: 45' },
    { id: 11, img: require('../assets/images/gif/73.gif'), option: 'Ans: 73' },
    { id: 12, img: require('../assets/images/gif/col5.gif'), option: 'Ans: Anything' },
    { id: 13, img: require('../assets/images/gif/col45.gif'), option: 'Ans: Anything' },
  ];
  