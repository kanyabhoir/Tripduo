import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomButton from '../components/CustomButton'
const QuickActionCard = ({ navigation }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>Quick Action</Text>

            <CustomButton navigation={navigation} btnTitle="Create Trip" targetScreen="Login" />
            <Text>Q Search Deatinations</Text>

            <TouchableOpacity style={styles.registerButton} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.registerText}>Messages</Text>
            </TouchableOpacity>


        </View>
    )
}

export default QuickActionCard

const styles = StyleSheet.create({

    card: {
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 23,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 4,
        width: "100%",
        marginBottom: 24
    },
    title: {
        fontSize: 28,
        fontWeight: "600",
        marginBottom: 12
    },
    registerButton: {
        backgroundColor: '#2563EB',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 10,
    },
    registerText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
})