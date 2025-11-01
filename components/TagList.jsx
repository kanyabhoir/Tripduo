import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const TagList = ({ tags }) => {
  const [expanded, setExpanded] = useState(false);
  const visibleTags = expanded ? tags : tags.slice(0, 3);
  return (
    <View style={styles.tags}>
      {visibleTags.map((tag, i) => (
        <View key={i} style={styles.tag}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      ))}
      {!expanded && tags.length > 3 && (
        <TouchableOpacity onPress={() => setExpanded(true)} style={styles.moreTag}>
          <Text style={styles.moreText}>+{tags.length - 3} more</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 10,
  },
  tag: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 6,
  },
  tagText: {
    fontSize: 12,
    color: "#333",
  },
  moreTag: {
    backgroundColor: "#e0e0e0",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 6,
  },
  moreText: {
    fontSize: 12,
    color: "#007bff",
    fontWeight: "bold",
  },
});

export default TagList;
