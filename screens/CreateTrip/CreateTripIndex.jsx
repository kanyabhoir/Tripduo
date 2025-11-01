import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import TripForm from '../CreateTrip/TripForm'
import ActivitiesScreen from '../CreateTrip/ActivitiesScreen'
import { SafeAreaView } from 'react-native-safe-area-context';
const CreateTripScreen = () => {
    const [step, setStep] = useState(1);
    const totalSteps = 6;

    const nextStep = () => {
        if (step < totalSteps) setStep(step + 1);
    };
    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{marginHorizontal:16}}>
                <Text style={styles.title}>Trip Creation</Text>
                <View style={styles.progressContainer}>
                    {Array.from({ length: totalSteps }).map((_, index) => {
                        const currentIndex = index + 1;
                        const isActive = currentIndex <= step;
                        return (
                            <View
                                key={currentIndex}
                                style={[styles.segment, isActive && styles.activeSegment]}
                            />
                        );
                    })}
                </View>
                <ScrollView>
                    {/* <View style={styles.card}>
                        <View style={styles.headerRow}>

                            <Text style={styles.title}>📌 Trip Detail</Text>
                        </View>

                        <Text style={styles.subtitle}>Basic info about your trip</Text>

                        <Text style={styles.progress}>{step}/{totalSteps}</Text>
                    </View> */}
                    <View style={styles.stepBox}>

                        {step === 1 && (
                            <>
                                {/* <TripForm /> */}



                                <Text style={styles.stepContent}>👋 Hello! Welcome to Trip Setup</Text>
                            </>


                        )}
                        {step === 2 && (
                            <ActivitiesScreen/>
                        )}
                        {step === 3 && <Text style={styles.stepContent}>📅 Pick your travel dates</Text>}
                        {step === 4 && <Text style={styles.stepContent}>🧑‍🤝‍🧑 Add your travel buddies</Text>}
                        {step === 5 && <Text style={styles.stepContent}>📝 Add notes about your trip</Text>}
                        {step === 6 && <Text style={styles.stepContent}>✅ Review everything before saving</Text>}
                    </View>
                </ScrollView>
                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.button, step === 1 && styles.disabledButton]}
                        onPress={prevStep}
                        disabled={step === 1}
                    >
                        <Text style={styles.buttonText}>Back</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={nextStep}>
                        <Text style={styles.buttonText}>{step === totalSteps ? "Save" : "Next"}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default CreateTripScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#111827',
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    segment: {
        flex: 1,
        height: 10,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 3,
        borderRadius: 5,
    },
    activeSegment: {
        backgroundColor: '#2563EB',
    },
    stepBox: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 10,
        color: '#2563EB',
    },
    stepContent: {
        fontSize: 18,
        color: '#374151',
        textAlign: 'center',
        paddingHorizontal: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 'auto',
    },
    button: {
        flex: 0.48,
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#9CA3AF',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },


    // -------------------------------------------
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
        width: "100%"
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    icon: {
        marginRight: 8,
    },
 
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        marginBottom: 10,
    },
    progress: {
        fontSize: 14,
        fontWeight: '500',
        color: '#2563EB',
        textAlign: 'right',
    },
});
