import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    Animated,
    ScrollView,
} from "react-native";

const TripCard = () => {
    const trips = [
        {
            destination: "Tokyo, Japan",
            status: "Planning",
            dates: "Dec 15, 2024 - Dec 29, 2024",
            budget: "₹35,000",
            companion: "With Aarav",
            image:
                "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
        },
        {
            destination: "Paris, France",
            status: "Confirm",
            dates: "Jan 10, 2025 - Jan 20, 2025",
            budget: "₹50,000",
            companion: "With Meera",
            image:
                "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
        },
        {
            destination: "Bali, Indonesia",
            status: "Pending",
            dates: "Feb 5, 2025 - Feb 15, 2025",
            budget: "₹40,000",
            image:
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        },
        {
            destination: "New York, USA",
            status: "Done",
            dates: "Nov 1, 2024 - Nov 10, 2024",
            budget: "₹70,000",
            companion: "With Priya",
            image:
                "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=800",
        },
    ];

    return (
        <ScrollView style={{ flex: 1 }}>
            {trips.map((trip, index) => {
                const [scale] = useState(new Animated.Value(1));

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
                    <Animated.View
                        key={index}
                        style={[styles.card, { transform: [{ scale }] }]}
                    >
                        <ImageBackground
                            source={{ uri: trip.image }}
                            style={styles.image}
                            imageStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
                        >
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{trip.status}</Text>
                            </View>
                        </ImageBackground>

                        <View style={styles.info}>
                            <Text style={styles.title}>📍 {trip.destination}</Text>
                            <Text style={styles.dates}>📆 {trip.dates}</Text>
                            <Text style={styles.budget}>💰 Budget: {trip.budget}</Text>
                            {trip.companion ?
                                <Text style={styles.companion}>👥 {trip.companion}</Text> : ""
                            }

                            <View style={styles.actions}>
                                <TouchableOpacity
                                    style={[styles.button, { backgroundColor: "#2563eb" }]}
                                    onPressIn={onPressIn}
                                    onPressOut={onPressOut}
                                >
                                    <Text style={styles.btnText}>Details</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.button, { backgroundColor: "#10b981" }]}
                                    onPressIn={onPressIn}
                                    onPressOut={onPressOut}
                                >
                                    <Text style={styles.btnText}>Manage</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Animated.View>
                );
            })}
        </ScrollView>
    );
};

export default TripCard;

const styles = StyleSheet.create({
    card: {
        width: "100%",
        alignSelf: "center",
        backgroundColor: "#fff",
        borderRadius: 16,
        marginVertical: 10,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
        elevation: 6,
        overflow: "hidden",
    },
    image: {
        height: 200,
        justifyContent: "flex-end",
        padding: 12,
    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#2563eb",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    badgeText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
    info: {
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 6,
        color: "#222",
    },
    dates: { fontSize: 14, color: "#555", marginBottom: 4 },
    budget: { fontSize: 14, color: "#444", marginBottom: 4 },
    companion: { fontSize: 14, color: "#666", marginBottom: 12 },
    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: "center",
    },
    btnText: { color: "#fff", fontWeight: "600" },
});
