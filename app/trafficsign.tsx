import { View, Text, SafeAreaView, ScrollView, ImageSourcePropType, Image } from 'react-native'
import React from 'react'
import AppBar from '@/components/AppBar'
type Documents = {
  id: string;
  title: string;
  image: ImageSourcePropType;
};

const Document: Documents[] = [
  {
    id: "01",
    title: "पर्किङ्ग स्थल",
    image: require("../assets/images/traficsign/71.png"),
  },
  {
    id: "02",
    title: "एकतर्फी बाटो",
    image: require("../assets/images/traficsign/72.png"),

  },
  {
    id: "03",
    title: "वर्क सप",//assets\images\traficsign\73.png
    image: require("../assets/images/traficsign/73.png"),

  },
  {
    id: "04",
    title: "प्राथमिक उपचार",//assets\images\traficsign\74.png
    image: require("../assets/images/traficsign/74.png"),

  },
  {
    id: "05",
    title: "उछिन्ने ठाउ",//assets\images\traficsign\75.png
    image: require("../assets/images/traficsign/75.png"),

  },
  {
    id: "06",
    title: "टेलिफोन",//assets\images\traficsign\76.png
    image: require("../assets/images/traficsign/76.png"),

  },
  {
    id: "07",
    title: "बाटो समाप्त",//assets\images\traficsign\77.png
    image: require("../assets/images/traficsign/77.png"),

  },
  {
    id: "08",
    title: "पैदल यात्रीको  बाटो ",//assets\images\traficsign\78.png
    image: require("../assets/images/traficsign/78.png"),

  },
  {
    id: "09",
    title: "पेट्रोल पम्प",
    image: require("../assets/images/traficsign/79.png"),

  },
  {
    id: "10",
    title: "बास बस्ने ठाउ",
    image: require("../assets/images/traficsign/80.png"),

  },
  {
    id: "11",
    title: "अस्पताल",
    image: require("../assets/images/traficsign/81.png"),

  },
  {
    id: "12",
    title: "जलपान",
    image: require("../assets/images/traficsign/82.png"),

  },
  {
    id: "13",
    title: "पैदल यात्री र साइकलको बाटो",
    image: require("../assets/images/traficsign/83.png"),

  },
  {
    id: "14",
    title: "साइकलको बाटो",
    image: require("../assets/images/traficsign/86.png"),

  },
  {
    id: "15",
    title: "बस विसौनी",
    image: require("../assets/images/traficsign/87.png"),

  },
  {
    id: "16",
    title: "वनभोज स्थाल ",
    image: require("../assets/images/traficsign/88.png"),

  },
  {
    id: "17",
    title: "जेब्रा क्रस",
    image: require("../assets/images/traficsign/89.png"),

  },
  {
    id: "18",
    title: "अत्यन्त जरुरि भएमात्र राख्ने",
    image: require("../assets/images/traficsign/90.png"),

  },
  {
    id: "19",
    title: "सडक छेउका रेखाहरु",
    image: require("../assets/images/traficsign/91.png"),

  },
  {
    id: "20",
    title: "सडक बिचका रेखाहरु",
    image: require("../assets/images/traficsign/92.png"),

  },
  {
    id: "21",
    title: "रोक्न निषेध",
    image: require("../assets/images/traficsign/1.png"),

  },
  {
    id: "22",
    title: "पार्किङ्ग निषेध",
    image: require("../assets/images/traficsign/2.png"),

  },
  {
    id: "23",
    title: "प्रवेश निषेध",
    image: require("../assets/images/traficsign/3.png"),

  },
  {
    id: "24",
    title: "दाया मोड्न निषेध",
    image: require("../assets/images/traficsign/4.png"),

  },
  {
    id: "25",
    title: "वाया मोड्न निषेध",
    image: require("../assets/images/traficsign/5.png"),

  },
  {
    id: "26",
    title: "यु-टर्न निषेध",
    image: require("../assets/images/traficsign/6.png"),

  },
  {
    id: "27",
    title: "अधिकतम गति सिमित",
    image: require("../assets/images/traficsign/7.png"),

  },
  {
    id: "28",
    title: "सवारी चौडाई सिमित",
    image: require("../assets/images/traficsign/8.png"),

  },
  {
    id: "29",
    title: "उछिन्ने निषेध",//assets\images\traficsign\9.png
    image: require("../assets/images/traficsign/9.png"),

  },
  {
    id: "30",
    title: "हर्न निषेध",//assets\images\traficsign\10.png
    image: require("../assets/images/traficsign/10.png"),

  },
  {
    id: "31",
    title: "रोक, हेर र जाउ",//assets\images\traficsign\11.png
    image: require("../assets/images/traficsign/11.png"),

  },
  {
    id: "32",
    title: "गति सिमा समाप्त",//assets\images\traficsign\12.png
    image: require("../assets/images/traficsign/12.png"),

  },
  {
    id: "33",
    title: "सिधा मात्र जाऊ",//assets\images\traficsign\13.png
    image: require("../assets/images/traficsign/13.png"),

  },
  {
    id: "34",
    title: "अगाडी गएर बाया मोड",//assets\images\traficsign\14.png
    image: require("../assets/images/traficsign/14.png"),

  },
  {
    id: "35",
    title: "कुनैतिरबाट जाऊ",//assets\images\traficsign\15.png
    image: require("../assets/images/traficsign/15.png"),

  },
  {
    id: "36",
    title: "सानो गोल घुम्ती दाईनेबाट \nआउनेलाइ जाने देउ",//assets\images\traficsign\16.png
    image: require("../assets/images/traficsign/16.png"),

  },
  {
    id: "37",
    title: "सवारी भार सीमा",//assets\images\traficsign\17.png
    image: require("../assets/images/traficsign/17.png"),

  },
  {
    id: "38",
    title: "बाया मोड",//assets\images\traficsign\18.png
    image: require("../assets/images/traficsign/18.png"),

  },
  {
    id: "39",
    title: "बाया च्याप",//assets\images\traficsign\19.png
    image: require("../assets/images/traficsign/19.png"),

  },
  {
    id: "40",
    title: "एकतर्फी सवारी",//assets\images\traficsign\20.png
    image: require("../assets/images/traficsign/20.png"),

  },
  {
    id: "41",
    title: "रोक र जान देऊ",//assets\images\traficsign\21.png
    image: require("../assets/images/traficsign/21.png"),

  },
  {
    id: "42",
    title: "कार निषेध",//assets\images\traficsign\23.png
    image: require("../assets/images/traficsign/23.png"),

  },
  {
    id: "43",
    title: "सवारी लम्बाई सीमा",//assets\images\traficsign\24.png
    image: require("../assets/images/traficsign/24.png"),

  },
  {
    id: "44",
    title: "सवारी उचाई सीमा",//assets\images\traficsign\25.png
    image: require("../assets/images/traficsign/25.png"),

  },
  {
    id: "45",
    title: "एक्सल भर सीमा",//assets\images\traficsign\26.png
    image: require("../assets/images/traficsign/26.png"),

  },
  {
    id: "46",
    title: "वयल गाडा निषेध",//assets\images\traficsign\28.png
    image: require("../assets/images/traficsign/28.png"),

  },
  {
    id: "47",
    title: "जाऊ (अस्थाई चिन्ह)",//assets\images\traficsign\30.png
    image: require("../assets/images/traficsign/30.png"),

  },
  {
    id: "48",
    title: "टि-जक्सन",//assets\images\traficsign\31.png
    image: require("../assets/images/traficsign/31.png"),

  },
  {
    id: "49",
    title: "खतरा",//assets\images\traficsign\32.png
    image: require("../assets/images/traficsign/32.png"),

  },
  {
    id: "50",
    title: "अगाडि दुईतर्फी बाटो सिधा",//assets\images\traficsign\33.png
    image: require("../assets/images/traficsign/33.png"),

  },
  {
    id: "51",
    title: "अगाडि दुईतर्फी बाटो",//assets\images\traficsign\34.png
    image: require("../assets/images/traficsign/34.png"),

  },
  {
    id: "52",
    title: "दाया मोड",//assets\images\traficsign\35.png
    image: require("../assets/images/traficsign/35.png"),

  },
  {
    id: "53",
    title: "दाया पुरा मोड",//assets\images\traficsign\36.png
    image: require("../assets/images/traficsign/36.png"),

  },
  {
    id: "54",
    title: "साघुरो बाटो",//assets\images\traficsign\37.png
    image: require("../assets/images/traficsign/37.png"),

  },
  {
    id: "55",
    title: "बढी उकालो",//assets\images\traficsign\38.png
    image: require("../assets/images/traficsign/38.png"),

  },
  {
    id: "56",
    title: "खतरनाक दबेको बाटो",//assets\images\traficsign\39.png
    image: require("../assets/images/traficsign/39.png"),

  },
  {
    id: "57",
    title: "दुई तिरबाट साघुरिएको सडक",//assets\images\traficsign\40.png
    image: require("../assets/images/traficsign/40.png"),

  },
  {
    id: "58",
    title: "पहिरो झर्ने ठाउ",//assets\images\traficsign\41.png
    image: require("../assets/images/traficsign/41.png"),

  },
  {
    id: "59",
    title: "दाहिने तिरबाट साघुरिएको सडक",//assets\images\traficsign\42.png
    image: require("../assets/images/traficsign/42.png"),

  },
  {
    id: "60",
    title: "दोहोरो मोड पहिलो बाया",//assets\images\traficsign\43.png
    image: require("../assets/images/traficsign/43.png"),

  },
  {
    id: "61",
    title: "वाई जक्सन",//assets\images\traficsign\44.png
    image: require("../assets/images/traficsign/44.png"),

  },
  {
    id: "62",
    title: "बायाबाट सवारी आउन सक्छ",//assets\images\traficsign\45.png
    image: require("../assets/images/traficsign/45.png"),

  },
  {
    id: "63",
    title: "दायाबाट सवारी आउन सक्छ",//assets\images\traficsign\46.png
    image: require("../assets/images/traficsign/46.png"),

  },
  {
    id: "64",
    title: "गोल घुम्ती",//assets\images\traficsign\47.png
    image: require("../assets/images/traficsign/47.png"),

  },
  {
    id: "65",
    title: "अगाडि उचाई सीमा",//assets\images\traficsign\48.png
    image: require("../assets/images/traficsign/48.png"),

  },
  {
    id: "66",
    title: "चौबाटो अगाडि मूल सडक",//assets\images\traficsign\49.png
    image: require("../assets/images/traficsign/49.png"),

  },
  {
    id: "67",
    title: "चौबाटो अगाडि शाखा सडक",//assets\images\traficsign\50.png
    image: require("../assets/images/traficsign/50.png"),

  },
  {
    id: "68",
    title: "बढि ओरालो",//assets\images\traficsign\51.png
    image: require("../assets/images/traficsign/51.png"),

  },
  {
    id: "69",
    title: "पाल्तु जनावर",//assets\images\traficsign\52.png
    image: require("../assets/images/traficsign/52.png"),

  },
  {
    id: "70",
    title: "कम उचाइमा विमानहरू",//assets\images\traficsign\53.png
    image: require("../assets/images/traficsign/53.png"),

  },
  {
    id: "71",
    title: "उठेको बाटो",//assets\images\traficsign\54.png
    image: require("../assets/images/traficsign/54.png"),

  },
  {
    id: "72",
    title: "दाया शाखा सडक",//assets\images\traficsign\56.png
    image: require("../assets/images/traficsign/56.png"),

  },
  {
    id: "73",
    title: "एकपछि अर्को दोबाटोहरु",//assets\images\traficsign\57.png
    image: require("../assets/images/traficsign/57.png"),

  },
  {
    id: "74",
    title: "दोहोरो सडक समाप्त",//assets\images\traficsign\58.png
    image: require("../assets/images/traficsign/58.png"),

  },
  {
    id: "75",
    title: "ट्राफिक लाईट",//assets\images\traficsign\59.png
    image: require("../assets/images/traficsign/59.png"),

  },
  {
    id: "76",
    title: "जंगली जनावर",//assets\images\traficsign\60.png
    image: require("../assets/images/traficsign/60.png"),

  },
  {
    id: "77",
    title: "अगाडि बाटोमा पैदल यात्री",//assets\images\traficsign\61.png
    image: require("../assets/images/traficsign/61.png"),

  },
  {
    id: "78",
    title: "नदीको किनारा",//assets\images\traficsign\62.png
    image: require("../assets/images/traficsign/62.png"),

  },
  {
    id: "79",
    title: "रेल अगाडी गेट नभएको",//assets\images\traficsign\63.png
    image: require("../assets/images/traficsign/63.png"),

  },
  {
    id: "80",
    title: "बाटोमा काम हुदै",//assets\images\traficsign\65.png
    image: require("../assets/images/traficsign/65.png"),

  },
  {
    id: "81",
    title: "जाच चौकी",//assets\images\traficsign\66.png
    image: require("../assets/images/traficsign/66.png"),

  },
  {
    id: "82",
    title: "बालबालिकाहरु",//assets\images\traficsign\67.png
    image: require("../assets/images/traficsign/67.png"),

  },
  {
    id: "83",
    title: "बाया तिर तिखो मोड",//assets\images\traficsign\68.png
    image: require("../assets/images/traficsign/68.png"),

  },
  {
    id: "84",
    title: "तिखो मोड ( अस्थाई बाटो  )",//assets\images\traficsign\69.png
    image: require("../assets/images/traficsign/69.png"),

  },
  {
    id: "85",
    title: "टि-जक्सन (दाया र बाया मोड)",//assets\images\traficsign\70.png
    image: require("../assets/images/traficsign/70.png"),

  },
 
];
const TrafficSign = () => {
  const renderDocuments = ({ item }: { item: Documents }) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 12 }}>
      
      <Image 
        source={item.image}
        style={{ width: 80, height: 80 }} 
        resizeMode="contain"
      />
      <View>
        <Text className='text-xl font-normal text-black leading-[1.5rem]'>{item.title}</Text>
      </View>
    </View>
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', }}>
      <View className="items-center bg-[#2563eb] pt-4 pb-4">
        <Text className="text-white text-2xl font-bold text-center">Road & Traffic Signs</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator= {false} style={{paddingHorizontal: 16, paddingVertical: 32 }}>
        {Document.map((documents) => (
          <View key={documents.id} style={{ borderWidth: 2, borderColor: '#D1D5DB', borderRadius: 24, marginBottom: 20 }}>
            {renderDocuments({ item: documents })}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
export default TrafficSign