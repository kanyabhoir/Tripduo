import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";

// Enable animation for Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const cardsData = [
  {
    id: 1,
    title: "Outdoor Activities",
    options: ["Hiking", "Cycling", "Running", "Camping", "Swimming", "Picnic"],
  },
  {
    id: 2,
    title: "Indoor Fun",
    options: ["Reading", "Cooking", "Yoga", "Board Games", "Painting", "Music"],
  },
  {
    id: 3,
    title: "Entertainment",
    options: ["Movies", "Concerts", "Gaming", "Karaoke", "Stand-up", "Theatre"],
  },
  {
    id: 4,
    title: "Sports",
    options: ["Cricket", "Football", "Tennis", "Badminton", "Gym", "Basketball"],
  },
  {
    id: 5,
    title: "Travel",
    options: ["Beach", "Mountains", "Road Trip", "City Tours", "Cruise", "Camping"],
  },
  {
    id: 6,
    title: "Food & Drinks",
    options: ["Coffee", "Vegan", "Street Food", "Wine", "Desserts", "BBQ"],
  },
];

const ActivitiesScreen = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});

  const toggleExpand = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedCard(expandedCard === id ? null : id);
  };

  const toggleOption = (cardId, option) => {
    setSelectedOptions((prev) => {
      const current = prev[cardId] || [];
      const newSelection = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [cardId]: newSelection };
    });
  };

  const handleNext = () => {
    console.log("User Selected Data:", selectedOptions);
  };

  // 🧮 Calculate total selected activities
  const totalSelected = Object.values(selectedOptions).reduce(
    (acc, curr) => acc + curr.length,
    0
  );

  const renderCard = ({ item }) => {
    const isExpanded = expandedCard === item.id;
    const selectedCount = selectedOptions[item.id]?.length || 0;

    return (
      <View style={styles.card}>
        <TouchableOpacity onPress={() => toggleExpand(item.id)} style={styles.cardHeader}>
          <Text style={styles.cardTitle}>
            {item.title} {selectedCount > 0 && `(${selectedCount})`}
          </Text>
          <Text style={styles.expandIcon}>{isExpanded ? "▲" : "▼"}</Text>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.optionsContainer}>
            {item.options.map((option) => {
              const selected = selectedOptions[item.id]?.includes(option);
              return (
                <TouchableOpacity
                  key={option}
                  style={[styles.optionBox, selected && styles.optionBoxSelected]}
                  onPress={() => toggleOption(item.id, option)}
                >
                  <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activities & Interests</Text>
      <Text style={styles.subtitle}>Choose your preferred activities</Text>

      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
      />

      {/* 🆕 Selected activities summary */}
      {totalSelected > 0 && (
        <View style={styles.selectionSummary}>
          <Text style={styles.selectionText}>
            {totalSelected} {totalSelected === 1 ? "activity" : "activities"} selected for your trip
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ActivitiesScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    width: "100%",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    marginBottom: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  expandIcon: {
    fontSize: 16,
    color: "#777",
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  optionBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 5,
  },
  optionBoxSelected: {
    backgroundColor: "#ff6961",
    borderColor: "#ff6961",
  },
  optionText: {
    color: "#333",
    fontSize: 14,
  },
  optionTextSelected: {
    color: "#fff",
  },
  selectionSummary: {
    backgroundColor: "#fff5f5",
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 6,
    marginVertical: 8,
  },
  selectionText: {
    color: "#ff6961",
    fontSize: 15,
    fontWeight: "600",
  },
  nextBtn: {
    backgroundColor: "#ff6961",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
  },
  nextText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
