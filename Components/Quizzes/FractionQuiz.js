import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather'
import Icon2 from 'react-native-vector-icons/FontAwesome'
import Icon3 from 'react-native-vector-icons/AntDesign'
import Icon4 from 'react-native-vector-icons/Ionicons'
import Voice from '@react-native-voice/voice';
//import * as Speech from 'expo-speech'

export default Test = ({navigation}) => {
  let [started, setStarted] = useState(false);
  let [results, setResults] = useState([]);
  const [question, setQuestion] = useState(0);
  const score = useRef(0);
  const [accuracy, setAccuracy] = useState(false);

  useEffect(() => {
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechResults = onSpeechResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    }
  }, []);

  const onSpeechResults = (result) => {
    setResults(result.value);
    for (let i = 0; i < result.value.length; i++) {
      if(result.value[i].includes(getAnswer())) {
          score.current++;
          setQuestion(question + 1);
          i = result.value.length;
      }
    }
    if(question > 4) {
        navigation.navigate('QuizDone')
    }
  };

  const onSpeechError = (error) => {
    console.log(error);
  };

  const questions = [
    'If a pizza had 3 slices at first, but only has 2 slices now, what is the fraction for the pizza left?',
    'What is the top number of a fraction called?',
    'How do you prefer to learn about a new city you plan to visit?',
    'When you need to remember a name, what helps you the most?',
    'How do you study for a test?',
    'In a group discussion, what role do you usually take?',
    'When you hear a new song, how do you remember the lyrics?',
    'How do you like to plan your daily schedule or to-do list?',
    'What helps you recall a story or a movie plot?',
    'When you have to learn a new dance step, how do you do it?',
    'When you have to learn a new dance step, how do you do it?',
  ];

  const answer = [
    '',
    '',
    '',
    '',
    '',
  ];

  const startSpeechToText = async () => {
    await Voice.start("en_US");
    setStarted(true);
        
  };

  const stopSpeechToText = async () => {
    await Voice.stop();
    setStarted(false);
    setQuestion(question + 1);
    //Speech.speak("hi");
  };

  return (
    <View style={styles.container}>
    <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon3 style={styles.headerIcon} name="back" size={80} color="black" />
    </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Quiz: Fractions</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.question}>{questions[question]}</Text>
        {!started ? 
            <TouchableOpacity style={styles.start} onPress={startSpeechToText}>
              <Icon style={styles.tabIconSelected} name="mic" size={80} color="black" />
            </TouchableOpacity>
        : undefined}
        {started ? 
            <TouchableOpacity style={styles.stop} onPress={stopSpeechToText}>
              <Icon2 style={styles.tabIconSelected} name="microphone" size={80} color="black" />
            </TouchableOpacity>
        : undefined}
        {results.map((result, index) => <Text key={index}>{result}</Text>)}
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity style={styles.tabButton}>
          <Icon3 style={styles.tabIconSelected} name="appstore-o" size={80} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon4 style={styles.tabIcon} onPress={() => navigation.navigate('Classroom')} name="school-outline" size={80} color="grey" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Icon3 style={styles.tabIconSelected} onPress={() => navigation.navigate('Settings')} name="setting" size={80} color="grey" />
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
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  headerIcon: {
    fontSize: 60,
  },
  question: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  start: {
    backgroundColor: 'red',
    borderRadius: 10,
    borderWidth: 5,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stop: {
    backgroundColor: 'green',
    borderRadius: 10,
    borderWidth: 5,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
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