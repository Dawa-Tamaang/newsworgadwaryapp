import { View, Text, SafeAreaView, FlatList, ScrollView } from 'react-native';
import React from 'react';
import AppBar from '@/components/AppBar';

type Processes = {
  id: string;
  title: string;
  subtitle: string;
};

const ITEM_HEIGHT = 300;

const Process: Processes[] = [
  {
    id: '01',
    title: '01. Written and Driving Practice',
    subtitle: 'You can practice for written examination through this app. For driving practice, you can visit nearest driving centres.',
  },
  {
    id: '02',
    title: '02. Filling Online Form',
    subtitle: 'Online form can be filled from DOTM official website where you have to fill your personal details, address details, and citizenship details. There is only limited quota so sometimes it might not get approved.',
  },
  {
    id: '03',
    title: '03. Document Submission',
    subtitle: 'All documents should be submitted on appointment date. Online registered data is verified and a medical test is taken (Color Blindness). The form payment should be done on the same day.',
  },
  {
    id: '04',
    title: '04. Exam (Likhit)',
    subtitle: '20 objective questions in which at least 2 will be traffic signs. The result will be published on the same day through SMS service, Facebook page, and website.',
  },
  {
    id: '05',
    title: '05. Trial',
    subtitle: 'Visit the centre designated by the transportation office. You will get 3 chances to pass your trial, and there should be at least a 10-day gap between each trial in case you fail.',
  },
  {
    id: '06',
    title: '06. Payment & License',
    subtitle: 'Once you have passed the trial, final payment should be made after 10 days. You can legally drive with that payment slip until you get your license. Distribution of smart licenses is very slow, and you can check the printed status through SMS or web service.',
  },
];

const Licenseprocess = () => {
  const renderProcesses = ({ item }: { item: Processes }) => (

    <View key={item.id} style={{ width: '100%', paddingHorizontal: 8 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#000' }}>{item.title}</Text>
      <Text style={{ fontSize: 18, color: '#4B5563', paddingHorizontal: 12 }}>{item.subtitle}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 20 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppBar />
        <Text style={{ fontSize: 40, fontWeight: 'normal', paddingHorizontal: 8, paddingVertical: 24 }}>
          License Process
        </Text>
        {Process.map((process) => (
          <View key={process.id} style={{ paddingVertical: 8 }}>{renderProcesses({ item: process })}</View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Licenseprocess;
