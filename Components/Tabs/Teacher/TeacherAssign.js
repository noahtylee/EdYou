import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'
import { ref, update } from 'firebase/database'
import { auth, database } from '../../../FirebaseConfig';

export default MultiSelectLessons = ({navigation}) => {
  const [selectedLessons, setSelectedLessons] = useState([]);

  const lessons = [
    { id: '1', title: 'Introduction to Fractions', fileName: 'FractionKin' },
    { id: '2', title: 'Adding Fractions', fileName: 'FractionRead' },
    { id: '3', title: 'Subtracting Fractions', fileName: 'FractionVisual' },
    { id: '4', title: 'Multiplying Fractions', fileName: 'FractionKin' },
    { id: '5', title: 'Dividing Fractions', fileName: 'FractionKin' },
    { id: '6', title: 'Division in Disguise', fileName: 'FractionKin' },
  ];

  const toggleLessonSelection = (lessonId) => {
    if (selectedLessons.includes(lessonId)) {
      setSelectedLessons(selectedLessons.filter((id) => id !== lessonId));
    } else {
      setSelectedLessons([...selectedLessons, lessonId]);
    }
  };

  const confirmSelect = () => {
    update(ref(database, 'classes/' + auth.currentUser.uid.substring(0, 5)), {
      lessons: selectedLessons
    });
    navigation.navigate('TeacherClassroom');
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('TeacherClassroom')}>
          <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Assign Lessons</Text>
      </View>

      <View style={styles.content}>
        {lessons.map((lesson) => (
          <TouchableOpacity
            key={lesson.id}
            style={[
              styles.lessonButton,
              selectedLessons.includes(lesson.id) && styles.selectedLessonButton,
            ]}
            onPress={() => toggleLessonSelection(lesson.id)}
          >
            <Text style={styles.lessonButtonText}>{lesson.title}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.interactButton} onPress={confirmSelect}>
            <Text style={styles.buttonText}>Assign Lessons</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabButton}>
          <Icon2 style={styles.tabIcon} name="school-outline" size={80} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} onPress={() => navigation.navigate('TeacherSettings')} name="setting" size={80} color="grey" />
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
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    marginBottom: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  lessonButton: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 20,
    borderWidth: 2,
    width: 300,
    margin: 5,
  },
  selectedLessonButton: {
    backgroundColor: '#78acff',
  },
  lessonButtonText: {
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
    marginHorizontal: '20%',
  },
  tabIcon: {
    fontSize: 50,
  },
  tabIconSelected: {
    fontSize: 50,
  },
});