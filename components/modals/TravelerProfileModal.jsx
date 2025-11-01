import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Image,
    TouchableWithoutFeedback,
} from "react-native";

const TravelerProfileModal = ({ visible, onClose, traveler }) => {
    if (!traveler) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.modalOverlay}>
                    <TouchableWithoutFeedback onPress={() => { }}>
                        <View style={styles.modalContainer}>
                            {/* Header */}
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Traveler Profile</Text>
                                <TouchableOpacity onPress={onClose}>
                                    <Text style={styles.closeBtn}>✕</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.divider} />

                            {/* Profile Info */}
                            <View style={styles.profileSection}>
                                <Image
                                    source={{ uri: traveler.image }}
                                    style={styles.profileImage}
                                />
                                <View style={styles.profileInfo}>
                                    <View style={{ flexDirection: "row", gap: 10 }}>
                                        <Text style={styles.name}>
                                            {traveler.name}
                                        </Text>
                                        <Text >
                                            {traveler.age} years
                                        </Text>
                                    </View>

                                    <Text style={styles.location}>📌 {traveler.location}</Text>
                                    <View style={styles.matView}>

                                        <Text style={styles.match}>{traveler.match}% match</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Travel Plans */}
                            <Text style={styles.subHeading}>Travel Plans</Text>
                            <View style={styles.planCards}>
                                <View style={styles.planCard}>
                                    <Text style={styles.planTitle}>📆 Travel Dates</Text>
                                    <Text style={styles.planText}>{traveler.travelDates}</Text>
                                </View>
                                <View style={styles.planCard}>
                                    <Text style={styles.planTitle}>✈️ Destination</Text>
                                    <Text style={styles.planText}>{traveler.destination}</Text>
                                </View>
                            </View>

                            {/* Interests */}
                            <Text style={styles.subHeading}>Interests</Text>
                            <View style={styles.tags}>
                                {traveler.interests.map((tag, i) => (
                                    <View key={i} style={styles.tag}>
                                        <Text style={styles.tagText}>{tag}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Action Buttons */}
                            <View style={styles.actions}>
                                <TouchableOpacity style={styles.likeBtn}>
                                    <Text style={styles.btnText}>❤️ Like Profile</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.messageBtn}>
                                    <Text style={styles.btnText}>💬 Send Message</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};


export default TravelerProfileModal

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },

    viewBtn: {
        backgroundColor: "#007bff",
        padding: 12,
        borderRadius: 10,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        width: "90%",
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    modalTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
    closeBtn: { fontSize: 18, color: "#999" },
    divider: {
        height: 1,
        backgroundColor: "#e0e0e0",
        marginVertical: 10,
    },

    profileSection: { flexDirection: "row", marginBottom: 16 },
    profileImage: { width: 80, height: 80, borderRadius: 40, marginRight: 12 },
    profileInfo: { justifyContent: "center" },
    name: { fontSize: 16, fontWeight: "bold" },
    location: { fontSize: 14, color: "#666" },
    match: { fontSize: 14, color: "green" },

    subHeading: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 12,
        marginBottom: 6,
    },

    planCards: { flexDirection: "row", justifyContent: "space-between" },
    planCard: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        padding: 10,
        marginRight: 8,
    },
    planTitle: { fontSize: 12, color: "#555" },
    planText: { fontSize: 14, },

    tags: { flexDirection: "row", flexWrap: "wrap", marginVertical: 8 },
    tag: {
        backgroundColor: "#e8f0fe",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        marginRight: 6,
        marginBottom: 6,
    },
    tagText: { fontSize: 12, color: "#333" },

    actions: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },
    likeBtn: {
        flex: 1,
        backgroundColor: "#045321ff",
        padding: 12,
        borderRadius: 10,
        marginRight: 8,
        alignItems: "center",
    },
    messageBtn: {
        flex: 1,
        backgroundColor: "#007bff",
        padding: 12,
        borderRadius: 10,
        marginLeft: 8,
        alignItems: "center",
    },
    btnText: { color: "#fff", fontWeight: "600" },
    matView: {
        backgroundColor: "#fff",
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        borderRadius: 20,
        width:"50%",
        backgroundColor:"#dcfce7",
        marginTop:4
    }
})