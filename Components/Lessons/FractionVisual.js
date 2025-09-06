import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/Ionicons';

export default Fraction = ({navigation}) => {
  const tutorial = require('../../images/Intro.mp4');

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Introduction to Fractions</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.fractionContainer}>
            <Text style={styles.fractionText}>1</Text>
            <View style={styles.fractionLine} />
            <Text style={styles.fractionText}>2</Text>
        </View>

        <Text style={styles.description}>
            A fraction is a way to represent a part of a whole. In this example, the number 1 represents the part we have, and the number 2 represents the whole.
        </Text>

        <Text style={styles.caption}>Visual Representation of 1/2</Text>

        <Video source={tutorial} paused={false} repeat={true} />

        <TouchableOpacity style={styles.interactButton}>
            <Text style={styles.buttonText} onPress={() => navigation.navigate('FractionQuiz')}>Go To Quiz</Text>
        </TouchableOpacity>
      </View>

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
    marginRight: 'auto',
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
  fractionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  fractionText: {
    fontSize: 24,
  },
  fractionLine: {
    height: 2,
    width: 100,
    backgroundColor: 'black',
    marginHorizontal: 10,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  fractionImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  caption: {
    fontSize: 14,
    color: 'gray',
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