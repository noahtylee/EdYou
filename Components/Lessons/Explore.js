import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'

export default Unit = ({navigation}) => {
  // Sample data for lessons and assignments
  const settingsData = [
    { id: '1', title: 'Perimeter of Shapes', fileName: 'FractionKin' },
    { id: '2', title: 'Area of Shapes', fileName: 'FractionRead' },
    { id: '3', title: 'Division with Three or More Digits', fileName: 'FractionKin' },
  ];

  const reviewData = [
    { id: '1', title: 'Two Digit Multiplication', fileName: 'FractionKin' },
    { id: '2', title: 'Introduction to Division', fileName: 'FractionRead' },
    { id: '3', title: 'Basic Geometry', fileName: 'FractionKin' },
  ];

  const renderListItem = ({ item }) => (
    <TouchableOpacity style={styles.listItem} onPress={() => navigation.navigate(item.fileName)}>
      <Text style={styles.listItemText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.classroom}>
        <Text style={styles.title}>Explore</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.subHead}>Recommended</Text>
        <View style={styles.content}>
            <FlatList
                data={settingsData}
                renderItem={renderListItem}
                keyExtractor={(item) => item.id}
            />
        </View>
        <Text style={styles.subHead}>Review</Text>
        <View style={styles.content}>
            <FlatList
                data={reviewData}
                renderItem={renderListItem}
                keyExtractor={(item) => item.id}
            />
        </View>
      </View>
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} onPress={() => navigation.navigate('Dashboard')} name="appstore-o" size={80} color="grey" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon2 style={styles.tabIcon} onPress={() => navigation.navigate('Classroom')} name="school-outline" size={80} color="grey" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} name="setting" size={80} color="black" />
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
  classroom: {
    borderBottomWidth: 2,
  },
  content: {
    flex: 1,
    marginRight: 'auto',
    width: '100%',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subHead: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10,
  },
  section: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItem: {
    backgroundColor: 'lightgray',
    padding: 10,
    margin: 5,
    borderRadius: 5,
  },
  listItemText: {
    fontSize: 20,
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