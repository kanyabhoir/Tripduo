import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const Card = ({cardName,totalCount}) => {
  return (
     <View style={styles.card}>
      {/* Left side */}
      <View>
        <Text style={styles.title}>{cardName}</Text>
        <Text style={styles.value}>{totalCount}</Text>
        <Text style={styles.subtext}>↑ 15% from last week</Text>
      </View>

      {/* Right side */}
      <View style={styles.iconWrapper}>
        <Icon name="eye-outline" size={28} color="#2563EB" />
      </View>
    </View>
  )
}

export default Card

const styles = StyleSheet.create({

    card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 23,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    width:"100%",
    marginBottom:24
  },
  title: {
    fontSize: 16,
    color: '#6b7280', // gray
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtext: {
    fontSize: 13,
    color: '#059669', // green
    marginTop: 2,
  },
  iconWrapper: {
    backgroundColor: '#EFF6FF', // light blue circle
    padding: 12,
    borderRadius: 50,
  },
})