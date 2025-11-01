import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
const { width } = Dimensions.get('window');
import Card from '../../components/Card'
import TravelCard from '../../components/TravelCard'
import QuickActionCard from '../../components/QuickActionCard'
import TripCard from '../../components/TripCard'
const HomeScreen = () => {
  const userName = "Kannya";

  return (
    <SafeAreaView style={styles.main}>
      <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome back,</Text>
        <Text style={styles.userName}>{userName}!</Text>
        <Text style={styles.subtitle}>
          Discover your next travel companion and plan amazing adventures together.
        </Text>
      </View>

      <View style={styles.cardContainer}>
         <Card cardName="Profile Views" totalCount="127"/>
         <Card cardName="New Matches" totalCount="8"/>
         <Card cardName="Active Trips" totalCount="3"/>
         <Card cardName="Messages" totalCount="27"/>
         <QuickActionCard/>
      </View>
      <Text style={styles.header2}>Potential Travel Matches</Text>

      <TravelCard/>
      <TravelCard/>
      <Text style={styles.header2}>Your Trip</Text>

      <TripCard/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  main:
  {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 40,
  },
  welcome: {
    fontSize: 20,
    color: '#000',
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#000',
    marginTop: 5,
  },
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardWrapper: {
    marginBottom: 20,
  },
header2:{
        fontSize: 28,
        fontWeight: "600",
        marginBottom: 12
    },
})




