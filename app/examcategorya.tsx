import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ImageSourcePropType,
  Image,
  Pressable,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type CategoryaItem = {
  id: string;
  image: ImageSourcePropType;
  title: string;
  subtitle: string;
};

const Categorya: CategoryaItem[] = [
  {
    id: "sawari1",
    image: require("../assets/images/sawari1.png"),
    title: "सवारी संचालन सम्बन्धी ज्ञान",
    subtitle: "सवारी संचालन सम्बन्धि ज्ञानमा जम्मा १३० ओटा प्रश्न छ।",
  },
  {
    id: "sawari2",
    image: require("../assets/images/sawari2.png"),
    title: "सवारी ऎन नियमसम्बन्धी ज्ञान",
    subtitle: "सवारी ऎन नियमसम्बन्धी ज्ञानमा जम्मा ९० ओटा प्रश्न छ।",
  },
  {
    id: "sawari3",
    image: require("../assets/images/sawari3.png"),
    title: "सवारी साधनको प्राबिधिक तथा यांत्रिक ज्ञान",
    subtitle:
      "सवारी साधनको प्राबिधिक तथा यांत्रिक ज्ञानमा जम्मा ८० ओटा प्रश्न छ।",
  },
  {
    id: "sawari4",
    image: require("../assets/images/sawari4.png"),
    title: "वातावरण प्रदुषण सम्बन्धि अवधारनात्मक ज्ञान",
    subtitle:
      "वातावरण प्रदुषण सम्बन्धि अवधारनात्मक ज्ञानमा जम्मा ३० ओटा प्रश्न छ।",
  },
  {
    id: "sawari5",
    image: require("../assets/images/sawari6.png"),
    title: "दुर्घटना सचेतना सम्बन्धि ज्ञान",
    subtitle: "दुर्घटना सचेतना सम्बन्धि ज्ञानमा जम्मा ६० ओटा प्रश्न छ।",
  },
];

const ExamCategoryA = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);

    if (categoryId === "sawari1") {
      router.push("/sawarisanchaalan");
    } else if (categoryId === "sawari2") {
      router.push("/sawarieen");
    } else if (categoryId === "sawari3") {
      router.push("/sawarisadhanprabidhik");
    } else if (categoryId === "sawari4") {
      router.push("/watawaranpradusan");
    } else if (categoryId === "sawari5") {
      router.push("/durghatanaasachetanaa");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View className="items-center bg-[#2563eb] pt-4 pb-4">
        <Text className="text-white text-2xl font-bold text-center">
          Questions of Driving License
        </Text>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ paddingHorizontal: 16 }}
      >
        <View style={{ marginVertical: 20, paddingLeft: 12 }}>
          <Text className="text-xl font-medium text-gray-400">
            Latest updates and answers to all Category A and K questions.
          </Text>
        </View>

        {Categorya.map((category) => (
          <Pressable
            key={category.id}
            onPress={() => handleCategoryPress(category.id)}
            style={{
              backgroundColor:
                selectedCategory === category.id ? "#2563eb" : "#f0f9ff",
              borderRadius: 12,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={{ flex: 2, marginRight: 12 }}>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    color:
                      selectedCategory === category.id ? "#ffffff" : "#1e3a8a",
                  }}
                >
                  {category.title}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color:
                      selectedCategory === category.id ? "#e0f2fe" : "#64748b",
                    marginTop: 8,
                  }}
                >
                  {category.subtitle}
                </Text>
                <Ionicons
                  name="arrow-forward-outline"
                  size={24}
                  color={
                    selectedCategory === category.id ? "#ffffff" : "#2563eb"
                  }
                  style={{ marginTop: 12 }}
                />
              </View>

              {/* Image */}
              <Image
                source={category.image}
                style={{
                  flex: 1,
                  width: 160,
                  height: 160,
                  resizeMode: "contain",
                }}
              />
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ExamCategoryA;
