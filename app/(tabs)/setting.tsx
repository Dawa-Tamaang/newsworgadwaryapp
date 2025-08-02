import { View, Text, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome, Ionicons } from "@expo/vector-icons";

const Setting = () => {
  const SettingData = [
    {
      id: "01",
      title: "Information",
      subtitle: "View general information about the app and its features.",
      icon: "info-circle",
    },
    
    {
      id: "02",
      title: "Privacy Policy",
      subtitle:
        "Review the app’s privacy policy to understand how your data is handled.",
      icon: "shield",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="items-center bg-[#2563eb] pt-4 pb-4">
        <Text className="text-white text-2xl font-bold text-center">
          Settings
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {SettingData.map((item) => (
          <View
            key={item.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
              backgroundColor: "#eff6ff",
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 16,
              marginVertical: 8,
              marginHorizontal: 16,
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                size={24}
                color="#2563eb"
                style={{ marginRight: 12 }}
              />
              <View style={{ flex: 1 }}>
                <Text className="text-xl">{item.title}</Text>
                <Text
                  className="text-sm text-gray-500 pr-5"
                  style={{ flexWrap: "wrap" }}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {item.subtitle}
                </Text>
              </View>
            </View>
            <FontAwesome name="angle-right" />
          </View>
        ))}

        {/* Social Media Section with Description in the same section */}
        <View
          style={{
            flexDirection: "column",
            backgroundColor: "#eff6ff",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
            marginVertical: 8,
            marginHorizontal: 16,
          }}
        >
          {/* Title and Icons Row */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Text className="text-xl">Social Media</Text>
            <View style={{ flexDirection: "row" }}>
              <Ionicons
                name="logo-facebook"
                size={24}
                color="#2563eb"
                style={{ marginHorizontal: 8 }}
              />
              <Ionicons
                name="logo-instagram"
                size={24}
                color="#2563eb"
                style={{ marginHorizontal: 8 }}
              />
              <Ionicons
                name="logo-youtube"
                size={24}
                color="#2563eb"
                style={{ marginHorizontal: 8 }}
              />
            </View>
          </View>
          {/* Subtitle */}
          <Text className="text-sm text-gray-500">
            Follow us on social media platforms like Facebook, Instagram, and
            YouTube.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Setting;
