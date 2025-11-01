import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    Animated,
} from "react-native";

import TagList from '../components/TagList'
import TravelerProfileModal from '../components/modals/TravelerProfileModal'
const TravelCard = () => {
    const [scale] = useState(new Animated.Value(1));
    const [modalVisible, setModalVisible] = useState(false);
    const traveler = {
        name: "Saurabh khondekar",
        age: 27,
        location: "Mumbai, Maharashtra",
        match: 87,
        travelDates: "Dec 15 - 25, 2024",
        destination: "Tokyo, Japan",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        interests: ["Photography", "Food Tours", "Museums", "Nightlife", "Shopping"],
    };
    const onPressIn = () => {
        Animated.spring(scale, {
            toValue: 0.97,
            useNativeDriver: true,
        }).start();
    };

    const onPressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            friction: 3,
            useNativeDriver: true,
        }).start();
    };

    return (
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
            <ImageBackground
                source={{ uri: "https://picsum.photos/600/400" }}
                style={styles.image}
                imageStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
            >
                <View style={styles.matchBadge}>
                    <Text style={styles.matchText}>90% Match</Text>
                </View>
            </ImageBackground>

            <View style={styles.infoSection}>
                <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
                    <Text style={styles.name}>Saurabh Khondekar</Text>
                    <Text> 32 years</Text>
                </View>

                <Text style={styles.location}>📍 Mumbai, Maharashtra</Text>
                <Text style={styles.travel}>
                    📆 Traveling <Text style={styles.highlight}>Oct 5-20 2025</Text>
                </Text>
                <Text style={styles.destination}>
                    ✈️ Destination: From Mumbai → Paris, France
                </Text>

                <TagList tags={["Food Tour", "Museums", "Photography", "Beaches", "Nightlife"]} />
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: "#2563eb" }]}
                        onPressIn={onPressIn}
                        onPressOut={onPressOut}
                    >
                        <Text style={styles.btnText1}>❌ {" "} Pass</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: "#2563eb" }]}
                            onPress={() => {
                            console.log("View clicked ✅");
                            setModalVisible(true);
                        }} 
                        onPressIn={onPressIn}
                        onPressOut={onPressOut}
                    >
                        <Text style={styles.btnText}>👁️ {" "} View</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: "#059669" }]}
                        onPressIn={onPressIn}
                        onPressOut={onPressOut}
                    >
                        <Text style={styles.btnText}>🔗 Link</Text>
                    </TouchableOpacity>
                </View>
                <TravelerProfileModal
                    visible={modalVisible}
                    onClose={() => setModalVisible(false)}
                    traveler={traveler}
                />
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: "100%",
        alignSelf: "center",
        backgroundColor: "#fff",
        borderRadius: 16,
        marginVertical: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 10,
        elevation: 5,
        overflow: "hidden",
    },
    image: {
        height: 350,
        justifyContent: "flex-start",
        alignItems: "flex-end",
        padding: 10,
    },
    matchBadge: {
        backgroundColor: "#fff",
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 12,
    },
    matchText: {
        color: "#1a5c1eff",
        fontWeight: "bold",
        fontSize: 12,
    },
    infoSection: {
        padding: 15,
    },
    name: {
        fontSize: 20,
        fontWeight: "600",
        color: "#222",
    },
    location: {
        fontSize: 14,
        color: "#666",
        marginVertical: 2,
    },
    travel: {
        fontSize: 14,
        marginTop: 5,
        color: "#444",
    },
    highlight: {
        color: "#ff4081",
        fontWeight: "bold",
    },
    destination: {
        fontSize: 14,
        marginVertical: 5,
        color: "#333",
    },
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
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12,
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    btnText: {
        color: "#fff",
        fontWeight: "bold",
    },
    btnText1: {
        color: "#000",
        fontWeight: "bold",
    },
});

export default TravelCard;
