import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const CustomButton = ({ btnTitle, targetScreen }) => {
      const navigation = useNavigation();
    return (
        <TouchableOpacity
            style={styles.Button}
            onPress={() => navigation.navigate(targetScreen)}
        >
            <Text style={styles.Text}>{btnTitle}</Text>
        </TouchableOpacity>
    );
};

export default CustomButton

const styles = StyleSheet.create({

    Button: {
        backgroundColor: '#2563EB',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 10,
    },
    Text: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
})