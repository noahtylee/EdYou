import React, {useState, useEffect} from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'
import { ref, set, update, onValue } from 'firebase/database'
import { auth, database } from '../../FirebaseConfig';

export default Classroom = ({navigation}) => {
  // Sample data for lessons and assignments
  const [first, setFirst] = useState('');
  const [code, setCode] = useState('');
  const [lessons, setLessons] = useState([]);
  const [displayOn, setDisplayOn] = useState('block');
  const [displayOff, setDisplayOff] = useState('none');

  useEffect(() => {
    //getData();
  }, []);

  const lessonsData = [
    { id: '1', title: 'Introduction to Fractions', fileName: 'Fraction' },
    { id: '2', title: 'Adding Fractions', fileName: 'Fraction' },
    { id: '3', title: 'Multiplying Fractions', fileName: 'Fraction' },
  ];

  const assignmentsData = [
    { id: 'A1', title: 'Introduction to Fractions', fileName: 'FractionQuiz' },
    { id: 'A2', title: 'Adding Fractions', fileName: 'FractionQuiz' },
    { id: 'A3', title: 'Multiplying Fractions', fileName: 'Fraction' },
  ];

  const renderListItem = ({ item }) => (
    <TouchableOpacity style={styles.listItem} onPress={() => navigation.navigate(item.fileName)}>
      <Text style={styles.listItemText}>{item.title}</Text>
    </TouchableOpacity>
  );

  // const getData = () => {
  //   const reference = ref(database, 'users/' + auth.currentUser.uid);
  //   onValue(reference, (snapshot) => {
  //     const data = snapshot.val();
  //     if(data.code != null)
  //       setCode(data.code);
  //   });
  //   if(code != null && code.length == 5) {
  //     const reference2 = ref(database, 'classes/' + code);
  //     onValue(reference2, (snapshot) => {
  //       const data = snapshot.val();
  //       setLessons(data.lessons);
  //     });
  //   }
  // }

  const joinClass = () => {
    setDisplayOn('none');
    setDisplayOff('block');
  }

  return (
    <View style={styles.container}>
      <View style={styles.classroom}>
        <Text style={styles.title}>Classroom</Text>
      </View>
      <View style={[{display: displayOn}, styles.initial]}>
        <Text style={styles.disTitle}>Join Class:</Text>
        <TextInput
            style={styles.input}
            onChangeText={setFirst}
            value={first}
            placeholder="Code"
            keyboardType="default"
          />
          <TouchableOpacity style={styles.disSub} onPress={joinClass}>
            <Text style={styles.disText}>Submit</Text>
          </TouchableOpacity>
      </View>
      <View style={[{display: displayOff}, styles.content]}>

        <View style={styles.section}>
          <Icon style={styles.tabIconSelected} name="pushpino" size={40} color="black" />
          <Text style={styles.subtitle}>Assignments</Text>
        </View>
        <FlatList
            data={assignmentsData}
            renderItem={renderListItem}
            keyExtractor={(item) => item.id}
        />

        <View style={styles.section}>
          <Icon style={styles.tabIconSelected} name="book" size={40} color="black" />
          <Text style={styles.subtitle}>Lessons</Text>
        </View>
        <FlatList
            data={lessonsData}
            renderItem={renderListItem}
            keyExtractor={(item) => item.id}
            onPress={(item) => navigation.navigate(item.fileName)}
        />
      </View>
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabButton}>
          <Icon style={styles.tabIconSelected} onPress={() => navigation.navigate('Dashboard')} name="appstore-o" size={80} color="grey" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon2 style={styles.tabIcon} name="school-outline" size={80} color="black" />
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
  classroom: {
    borderBottomWidth: 2,
  },
  content: {
    flex: 1,
    marginRight: 'auto',
    width: '100%',
  },
  initial: {
    flex: 1,
    alignItems: 'center',
  },
  disTitle: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  disSub: {
    backgroundColor: '#478eff',
    width: 100,
    height: 50,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
  },
  disText: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Roboto',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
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
  input: {
    height: 50,
    width: 200,
    margin: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'grey',
    padding: 10,
    fontSize: 20,
    backgroundColor: '#fff',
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