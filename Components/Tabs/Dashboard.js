import { StatusBar } from 'expo-status-bar';
import React from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'
import Icon3 from 'react-native-vector-icons/Entypo'

export default Dashboard = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image style={styles.profileImage} source={require('C:/Users/noaht/ReactNative/EdYou/images/defaultAvatar.png')} />
        <Text style={styles.profileButtonText}>Noah Lee</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.progress}>
          <Text style={styles.progressText}>Unit Completion: 0%</Text>
          <View style={styles.outer}>
            <View style={styles.inner}></View>
          </View>
        </View>

        <TouchableOpacity style={styles.statsContainer} onPress={()=> navigation.navigate('FractionKin')}>
          <View>
            <Text style={styles.statsTitle}>Next Lesson:</Text>
            <Text style={styles.statsLesson}>Adding Fractions</Text>
          </View>
          <Icon style={styles.statsIcon} name="database" size={80} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.statsContainer} onPress={() => navigation.navigate('Unit')}>
          <View>
            <Text style={styles.statsTitle}>Current Unit</Text>
            <Text style={styles.statsLesson}>Fractions</Text>
          </View>
          <Icon3 style={styles.statsIcon} name="list" size={80} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.statsContainer} onPress={() => navigation.navigate('Explore')}>
          <Text style={styles.statsTitle}>Explore Lessons</Text>
          <Icon3 style={styles.statsIcon} name="compass" size={80} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.interactButton}>
            <Text style={styles.buttonText} onPress={() => navigation.navigate('Chatbot')}>Tutor Bot</Text>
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
    justifyContent: 'center',
    backgroundColor: '#f6f6f6',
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
  profileImage: {
    height: 50,
    width: 50,
    margin: 10,
  },
  profileButtonText: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  progress: {
    borderRadius: 5,
    backgroundColor: 'white',
    margin: 10,
    padding: 5,
  },
  progressText: {
    fontSize: 30,
    fontWeight: 'bold',
    margin: 10,
  },
  outer: {
    borderRadius: 50,
    borderWidth: 5,
    alignSelf: 'stretch',
  },
  inner: {
    width: '10%',
    height: 50,
    borderRadius: 50,
    backgroundColor: 'blue',
  },
  statsContainer: {
    borderRadius: 5,
    padding: 10,
    margin: 10,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  statsLesson: {
    fontSize: 25,
  },
  statsIcon: {
    fontSize: 60,
    marginLeft: 'auto',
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