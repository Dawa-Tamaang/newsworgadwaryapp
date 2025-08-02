import { View, Text, SafeAreaView, FlatList, ScrollView } from 'react-native'
import React from 'react'
import AppBar from '@/components/AppBar'

type Newlicenses = {
  id: string;
  title: string;
  option?: string[];
  detail?: string;
};
type Addcategories = {
  id: string;
  title: string;
  option?: string[];
  detail?: string;
};
type RenewLicenses = {
  id: string;
  title: string;
  option?: string[];
  detail?: string;
};
type Smartcards = {
  id: string;
  title: string;
  option?: string[];
  detail?: string;
};

const Newlicense: Newlicenses[] = [
  {
    id: "01",
    title: "1. Fill-up Personal Details.",
    option: [
      'Log into the system by entering your mobile number and Captcha.',
      'Enter MPIN received in your mobile message box.',
      'Select First Option if not applied before or Third option if biometric or exam given but not got license: from given three options for first log into the system.',
      'Select your Nationality.',
      'Enter Citizenship Details.',
      'Enter remaining Individual Details and Upload Citizenship/Passport in the case of Foreign.',
      'Preview of whatever entered into the system.',
      'Click Submit if all provided information is OK. Otherwise, correct and then submit.',
    ],
    detail: "Your Dashboard is seen with license information in brief with all options."
  },
  {
    id: "02",
    title: "02. Apply for Add Category",
    option: [
      'Select Category',
      'Select Medical in the Office or Outside.',
      'Select Transport Management Office where to apply.',
      'Select Transport Management Office Visit Date.',
      'Submit the Application.',
      'Download the application',
    ],
  },
  {
    id: "03",
    title: "03. Visit the Transport Management Office on selected Visit Date",
  },
  {
    id: "04",
    title: "04. Pay Entry Free/ Tax Online using the system. You can also pay directly visiting the bank desk of the office",
  },
];
const Addcategory: Addcategories[] = [
  {
    id: "01",
    title: "1. Log into the Dashboard of the System",
    option: ['Log into the system by entering your mobile number and Captcha.',
      'Enter MPIN received in your mobile message box.',
      'Select Second Opetion from given three options for first log into the system.',
      'Link your mobile phone with license number by providing license number, DoB and Email.',
      'Your License Information is displayed to check whether correct or not.',
      'If information is not correct, visit the related office for correcting information before requestion any throught system.',
    ],
    detail: "Your Dashboard is Seen with license information in brief with all options."
  },
  {
    id: "02",
    title: "02. Apply for Add Category",
    option: ['Select Category',
      'Select Medical in the Offiece or Outside.',
      'If selected Medical outside from the Transport Management Office, Select Doctor and Date.',
      'Select Transport Management Office where to apply.',
      'Select Transport Management Office Visit Date.',
      'Submit the Application.',
      'Download the application',
    ],
  },
  {
    id: "03",
    title: "03. Visit the Transport Management Office on selceted Visit Date",
  },
  {
    id: "04",
    title: "Pay Entry Free/ Tax Online using the system. Your can aslo pay directly visiting the bank desk of the office",
  },
  
];

const RenewLicense: RenewLicenses[] = [
  {
    id: "01",
    title: "1. Log into the Dashboard of the System",
    option: ['Log into the system by entering your mobile number and Captcha.',
      'Enter MPIN received in your mobile message box.',
      'Select Second Opetion from given three options for first log into the system.',
      'Link your mobile phone with license number by providing license number, DoB and Email.',
      'Your License Information is displayed to check whether correct or not.',
      'If information is not correct, visit the related office for correcting information before requestion any throught system.',
    ],
    detail: "Your Dashboard is Seen with license information in brief with all options."
  },
  {
    id: "02",
    title: "02. Apply for Renew License",
    option: [
      'Select Medical in the Offiece or Outside.',
      'If selected Medical outside from the Transport Management Office, Select Doctor and Date.',
      'Select Transport Management Office where to apply.',
      'Select Transport Management Office Visit Date.',
      'Submit the Application.',
    ],
  },
  {
    id: "04",
    title: "Pay Entry Free/ Tax Online using the system. Your can aslo pay directly visiting the bank desk of the office",
  },
  
];

const Smartcard: Smartcards[] = [
  {
    id: "01",
    title: "1. Log into the Dashboard of the System",
    option: ['Log into the system by entering your mobile number and Captcha.',
      'Enter MPIN received in your mobile message box.',
      'Select Second Opetion from given three options for first log into the system.',
      'Link your mobile phone with license number by providing license number, DoB and Email.',
      'Your License Information is displayed to check whether correct or not.',
      'If information is not correct, visit the related office for correcting information before requestion any throught system.',
    ],
    detail: "Your Dashboard is Seen with license information in brief with all options."
  },
  {
    id: "02",
    title: "02. Apply for Smart Card Fast Printing",
    option: [
      'Click the Smart Card Fast Printing Option.',
      'Select appropriate reason for fast printing.',
      'Upload all required documents scanned from original copy.',
      
      'Submit the Application.',
    ],
    detail: "Visit the Help Desk of Department of Transport Management with all original documents to collect your approved application."
  },
  
  
];
// Define a fixed height for each item in the list
const ITEM_HEIGHT = 100;

const Registrationprocess = () => {
  // Function to render each item in FlatList
  const renderItem = ({ item }: { item: Newlicenses }) => (
    <View style={{ paddingHorizontal: 10 }}>
      <Text className='font-bold text-xl mb-3'>{item.title}</Text>
      {item.option && item.option.map((option, index) => (
        <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
      ))}
      <Text className='font-medium text-xl mb-3'>{item.detail}</Text>
    </View>
  );
  const renderNewLicense = ({ item }: { item: RenewLicenses }) => (
    <View style={{ paddingHorizontal: 10 }}>
      <Text className='font-bold text-xl mb-3'>{item.title}</Text>
      {item.option && item.option.map((option, index) => (
        <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
      ))}
      <Text className='font-medium text-xl mb-3'>{item.detail}</Text>
    </View>
  );
  const renderNewCategory = ({ item }: { item: Addcategories }) => (
    <View style={{ paddingHorizontal: 10 }}>
      <Text className='font-bold text-xl mb-3'>{item.title}</Text>
      {item.option && item.option.map((option, index) => (
        <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
      ))}
      <Text className='font-medium text-xl mb-3'>{item.detail}</Text>
    </View>
  );
  const renderSmartCard = ({ item }: { item: Smartcards }) => (
    <View style={{ paddingHorizontal: 10 }}>
      <Text className='font-bold text-xl mb-3'>{item.title}</Text>
      {item.option && item.option.map((option, index) => (
        <Text key={index} style={{ paddingLeft: 10, paddingBottom: 6}}>- {option}</Text>
      ))}
      <Text className='font-medium text-xl mb-3'>{item.detail}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 }} className="pt-12">
      <ScrollView showsVerticalScrollIndicator= {false}>
        <AppBar />
        <Text className='items-start text-2xl font-bold mx-2 leading-[3.5rem]'>
          Registration Process for New License
        </Text>
        <FlatList
          data={Newlicense}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          getItemLayout={(data, index) => (
            { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
          )}
          scrollEnabled= {false}
        />
        <Text className='items-start text-2xl font-bold mx-2 leading-[3.5rem]'>
          Registration Process for New Category
        </Text>
        <FlatList
          data={Addcategory}
          renderItem={renderNewCategory}
          keyExtractor={(item) => item.id}
          getItemLayout={(data, index) => (
            { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
          )}
          scrollEnabled= {false}
        />
        <Text className='items-start text-2xl font-bold mx-2 leading-[3.5rem]'>
          Registration Process for New License
        </Text>
        <FlatList
          data={Newlicense}
          renderItem={renderNewLicense}
          keyExtractor={(item) => item.id}
          getItemLayout={(data, index) => (
            { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
          )}
          scrollEnabled= {false}
        />
        <Text className='items-start text-2xl font-bold mx-2 leading-[3.5rem]'>
          Registration Process for Smart Card Fast Printing
        </Text>
        
        <FlatList
          data={Smartcard}
          renderItem={renderSmartCard}
          keyExtractor={(item) => item.id}
          getItemLayout={(data, index) => (
            { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
          )}
          scrollEnabled= {false}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Registrationprocess;
