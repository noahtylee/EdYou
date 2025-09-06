import React, {useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { ref, onValue } from 'firebase/database'
import { auth, database } from '../../../FirebaseConfig';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'

export default TeacherClassroom = ({navigation}) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  // Sample data for lessons and assignments

  const renderListItem = ({ item }) => (
    <View style={styles.listItem}>
      <Text style={styles.listItemText}>{getLesson(item)}</Text>
    </View>
  );

  const getData = () => {
    const reference = ref(database, 'users/' + auth.currentUser.uid);
    onValue(reference, (snapshot) => {
      const data = snapshot.val();
      setName(data.firstName);
    });
    const reference2 = ref(database, 'classes/' + auth.currentUser.uid.substring(0, 5));
    onValue(reference2, (snapshot) => {
      const data = snapshot.val();
      setCode(data.code);
      setLessons(data.lessons);
    });
    console.log(lessons[0]);
  }

  function getLesson(id) {
    const tests = ['Introduction to Fractions', 'Adding Fractions', 'Subtracting Fractions', 'Multiplying Fractions', 'Dividing Fractions', 'Division in Disguise'];
    return tests[id - 1];
  }

  return (
    <View style={styles.container}>
      <View style={styles.classroom}>
        <Text style={styles.title}>{name + '\'s Classroom'}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.subtitle}>{'Class Code: ' + code}</Text>
        <TouchableOpacity style={styles.statsContainer} onPress={()=> navigation.navigate('TeacherAssign')}>
          <View>
            <Text style={styles.statsTitle}>Assign Lessons</Text>
          </View>
          <Icon style={styles.statsIcon} name="database" size={80} color="black" />
        </TouchableOpacity>
        <Text style={styles.subtitle}>Currently Assigned</Text>
        <FlatList
            data={lessons}
            renderItem={renderListItem}
            keyExtractor={(item) => {item.id}}
        />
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
  classroom: {
    borderBottomWidth: 2,
    marginBottom: 20,
  },
  content: {
    flex: 1,
    marginRight: 'auto',
    width: '100%',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10,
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
  statsContainer: {
    borderRadius: 20,
    padding: 10,
    margin: 10,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    borderWidth: 2,
  },
  statsTitle: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  statsIcon: {
    fontSize: 60,
    marginLeft: 'auto',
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