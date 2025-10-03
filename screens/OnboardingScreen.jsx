import React from 'react';
import {
    View,
    Text,
    ImageBackground,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import Swiper from 'react-native-swiper';

const { width, height } = Dimensions.get('window');

const slides = [
    {
        id: 1,
        image: 'https://picsum.photos/800/1600?1',
        title: 'Welcome to Tripduo',
        description: 'Your perfect travel companion for every trip.',
    },
    {
        id: 2,
        image: 'https://picsum.photos/800/1600?2',
        title: 'Plan Your Journey',
        description: 'Easily organize flights, hotels, and adventures.',
    },
    {
        id: 3,
        image: 'https://picsum.photos/800/1600?3',
        title: 'Travel With Ease',
        description: 'Enjoy seamless experiences with Tripduo.',
    },
];

const OnboardingScreen = ({ navigation }) => {
    return (
        <Swiper
            autoplay
            autoplayTimeout={3}
            showsPagination
            dotColor="#ccc"
            activeDotColor="#2563EB"
            //   loop={false}
            loop
        >
            {slides.map((slide, index) => (
                <ImageBackground
                    key={slide.id}
                    source={{ uri: slide.image }}
                    style={styles.imageBackground}
                >
                    <View style={styles.overlay} />
                    <TouchableOpacity
                        style={styles.skipButton}
                        onPress={() => navigation.replace('Registration')}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.skipText}>Skip</Text>
                    </TouchableOpacity>
                    <View style={styles.contentBox}>
                        <Text style={styles.title}>{slide.title}</Text>
                        <Text style={styles.description}>{slide.description}</Text>
                    </View>
                    {index === slides.length - 1 && (
                        <TouchableOpacity
                            style={styles.getStartedButton}
                            onPress={() => navigation.replace('Registration')}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.getStartedText}>Get Started</Text>
                        </TouchableOpacity>
                    )}
                </ImageBackground>
            ))}
        </Swiper>
    );
};

const styles = StyleSheet.create({
    imageBackground: {
        flex: 1,
        width,
        height,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
        zIndex: 1, 
    },
    skipButton: {
        position: 'absolute',
        top: 40,
        right: 20,
        padding: 8,
        zIndex: 3,
    },
    skipText: {
        color: '#fff',
        fontSize: 23,
        fontWeight: '600',
    },
    contentBox: {
        padding: 20,
        marginBottom: 120,
        alignItems: 'center',
        zIndex: 2,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        color: '#eee',
        marginTop: 10,
        textAlign: 'center',
    },
    getStartedButton: {
        position: 'absolute',
        bottom: 40,
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 30,
        zIndex: 3,
    },
    getStartedText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default OnboardingScreen;
