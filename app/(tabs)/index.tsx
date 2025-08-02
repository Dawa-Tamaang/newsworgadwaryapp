import Carousel from "@/components/Carousel";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

const { width: screenWidth } = Dimensions.get("window");

interface Category {
  id: string;
  name: string;
  icon: string;
}

const categories: Category[] = [
  { id: "studyQuestions", name: "Study Questions", icon: "book-outline" },
  { id: "colorVisionTest", name: "Color Vision Test", icon: "eye-outline" },
  { id: "trafficSigns", name: "Traffic Signs", icon: "trail-sign-outline" },
];

interface MoreInfo {
  id: string;
  name: string;
  icon: string;
}

const moreinfos: MoreInfo[] = [
  { id: "licenseProcess", name: "License Process", icon: "card-outline" },
  {
    id: "registrationProcess",
    name: "Registration Process",
    icon: "clipboard-outline",
  },
  {
    id: "requiredDocuments",
    name: "Required Documents",
    icon: "documents-outline",
  },
  {
    id: "trailInformation",
    name: "Trail Information",
    icon: "information-outline",
  },
  { id: "faqs", name: "FAQs", icon: "chatbox-ellipses-outline" },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMoreInfo, setSelectedMoreInfo] = useState<string | null>(null);
  const router = useRouter();

  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === "studyQuestions") {
      router.push("/exam");
    } else if (categoryId === "colorVisionTest") {
      router.push("../visiontest");
    } else if (categoryId === "trafficSigns") {
      router.push("../trafficsign");
    }
  };

  const handleMoreInfoPress = (moreinfoId: string) => {
    setSelectedMoreInfo(moreinfoId);
    if (moreinfoId === "licenseProcess") {
      router.push("../licenseprocess");
    } else if (moreinfoId === "registrationProcess") {
      router.push("../registrationprocess");
    } else if (moreinfoId === "requiredDocuments") {
      router.push("../requireddocuments");
    } else if (moreinfoId === "trailInformation") {
      router.push("../trailinformation");
    } else if (moreinfoId === "faqs") {
      router.push("../faqs");
    }
  };

  const renderCategory = ({ item }: { item: Category }) => (
    <Pressable
      onPress={() => handleCategoryPress(item.id)}
      style={styles.categoryItem}
      testID={`category-${item.id}`}
    >
      <View
        style={[
          styles.iconContainer,
          selectedCategory === item.id
            ? styles.selectedIconContainer
            : styles.unselectedIconContainer,
        ]}
      >
        <Ionicons
          name={item.icon as any}
          size={28}
          color={selectedCategory === item.id ? "#1d4ed8" : "#6b7280"}
        />
      </View>
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.id
            ? styles.selectedText
            : styles.unselectedText,
        ]}
        numberOfLines={2}
      >
        {item.name}
      </Text>
    </Pressable>
  );

  const renderMoreInfo = ({ item }: { item: MoreInfo }) => (
    <Pressable
      onPress={() => handleMoreInfoPress(item.id)}
      style={styles.moreInfoItem}
      testID={`moreinfo-${item.id}`}
    >
      <View
        style={[
          styles.moreInfoIconContainer,
          selectedMoreInfo === item.id
            ? styles.selectedIconContainer
            : styles.unselectedIconContainer,
        ]}
      >
        <Ionicons
          name={item.icon as any}
          size={26}
          color={selectedMoreInfo === item.id ? "#1d4ed8" : "#6b7280"}
        />
      </View>
      <Text
        style={[
          styles.moreInfoText,
          selectedMoreInfo === item.id
            ? styles.selectedText
            : styles.unselectedText,
        ]}
        numberOfLines={2}
      >
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Sworgadwary Driving License</Text>
      </View>
      <ScrollView style={styles.scrollView}>
        {/* Image Slider Section */}
        <Carousel />
        <Animated.View
          style={styles.sectionContainer}
          entering={FadeInDown.duration(500).delay(200).springify()}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore Topics</Text>
          </View>
          {/* Category List */}
          <View style={styles.categoryContainer}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryWrapper}>
                {renderCategory({ item: category })}
              </View>
            ))}
          </View>
        </Animated.View>
        {/* More Information Section */}
        <Animated.View
          style={styles.sectionContainer}
          entering={FadeInDown.duration(500).delay(200).springify()}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>More Information</Text>
          </View>
          {/* Horizontal Scrollable MoreInfo List */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.moreInfoScrollView}
            contentContainerStyle={styles.moreInfoContentContainer}
          >
            {moreinfos.map((moreinfo) => (
              <View key={moreinfo.id} style={styles.moreInfoWrapper}>
                {renderMoreInfo({ item: moreinfo })}
              </View>
            ))}
          </ScrollView>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    alignItems: "center",
    backgroundColor: "#2563eb",
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 28,
  },
  scrollView: {
    flex: 1,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2937",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  categoryWrapper: {
    flex: 1,
    alignItems: "center",
  },
  categoryItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    minHeight: 120,
    width: (screenWidth - 64) / 3,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#f8fafc",
  },
  moreInfoIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "#f8fafc",
  },
  selectedIconContainer: {
    borderWidth: 2,
    borderColor: "#1d4ed8",
    backgroundColor: "#eff6ff",
  },
  unselectedIconContainer: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f8fafc",
  },
  categoryText: {
    textAlign: "center",
    fontSize: 13,
    lineHeight: 16,
    color: "#374151",
    paddingHorizontal: 4,
  },
  moreInfoText: {
    textAlign: "center",
    fontSize: 12,
    lineHeight: 14,
    color: "#374151",
    paddingHorizontal: 4,
    width: 80,
  },
  selectedText: {
    fontWeight: "bold",
    color: "#1d4ed8",
  },
  unselectedText: {
    fontWeight: "500",
    color: "#6b7280",
  },
  moreInfoScrollView: {
    paddingHorizontal: 20,
  },
  moreInfoContentContainer: {
    flexDirection: "row",
    paddingRight: 20,
  },
  moreInfoWrapper: {
    marginRight: 16,
  },
  moreInfoItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    minHeight: 110,
    width: 80,
  },
});
