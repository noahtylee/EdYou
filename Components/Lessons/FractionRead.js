import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'

export default Fraction = ({navigation}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Introduction to Fractions</Text>
      </View>
      <ScrollView>
      <View style={styles.content}>

<Text style={styles.description}>
    A fraction is a way to represent a part of a whole. In this example, the number 1 represents the part we have, and the number 2 represents the whole.
</Text>

<View style={styles.fractionContainer}>
    <Text style={styles.numerator}>
        1
    </Text>
    <Text style={styles.denominator}>
        2
    </Text>
</View>

<Text style={styles.description}>
    Think about a pizza with 2 slices. The bottom number is the entire pizza, so 2 slices. But the top number is the pieces that are left in the pizza. Since the top number is 1, we only have 1 slice, out of 2 total slices.
</Text>

<Text style={styles.description}>
    A part of a whole pizza is a fraction. The top number is called a "numerator" and the bottom number is called a "denominator"
</Text>

<Text style={styles.description}>
    Thought experiment: If a pizza had 4 slices, but only 3 are left, what would the numerator be? What abou the denominator?
</Text>

<TouchableOpacity style={styles.interactButton}>
    <Text style={styles.buttonText} onPress={() => navigation.navigate('FractionQuiz')}>Go To Quiz</Text>
</TouchableOpacity>
</View>
      </ScrollView>
      

      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} name="appstore-o" size={80} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon2 style={styles.tabIcon} onPress={() => navigation.navigate('Classroom')} name="school-outline" size={80} color="grey" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} onPress={() => navigation.navigate('Settings')} name="setting" size={80} color="grey" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerIcon: {
    fontSize: 60,
  },
  numerator: {
    fontSize: 40,
    fontWeight: 'bold',
    borderBottomWidth: 2,
  },
  denominator: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 19,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  fractionImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  interactButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tabs: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 2,
  },
  tabButton: {
    display: 'flex',
    marginVertical: 10,
    marginHorizontal: '10%',
  },
  tabIcon: {
    fontSize: 50,
  },
  tabIconSelected: {
    fontSize: 50,
  },
});