import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import { ref, update } from 'firebase/database'
import { auth, database } from '../../FirebaseConfig';


export default LearningStyleTest = ({navigation}) => {
  const [question, setQuestion] = useState(0);
  const [progress, setProgress] = useState("0%");
  const visual = useRef(0);
  const auditory = useRef(0);
  const read = useRef(0);
  const kinesthetic = useRef(0);
  const [backQuestion, setBack] = useState("");
  const [backSize, setBackIcon] = useState(0);

  useEffect(() => {
    if(question > 9) {
      update(ref(database, 'users/' + auth.currentUser.uid), {
        visual: visual.current,
        auditory: auditory.current,
        read: read.current,
        kinesthetic: kinesthetic.current,
      });
      navigation.navigate('TestStart');
    }
    if(question > 0) {
      setBack("Back To Last Question");
      setBackIcon(30);
    } else {
      setBack("");
      setBackIcon(0);
    }
    if(question == 0) {
      setProgress("0%");
    } else if(question == 1) {
      setProgress("10%");
    } else if(question == 2) {
      setProgress("20%");
    } else if(question == 3) {
      setProgress("30%");
    } else if(question == 4) {
      setProgress("40%");
    } else if(question == 5) {
      setProgress("50%");
    } else if(question == 6) {
      setProgress("60%");
    } else if(question == 7) {
      setProgress("70%");
    } else if(question == 8) {
      setProgress("80%");
    } else if(question == 9) {
      setProgress("90%");
    }
  }, [question]);

  const questions = [
    'When you try to remember a new phone number, what do you do?',
    'When you read a book, do you prefer:',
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

  const answerA = [
    'Visualize the numbers in your mind',
    'Seeing diagrams, illustrations, or pictures',
    'Looking at maps and pictures of the city',
    'Associating the name with the person\'s face',
    'Creating mind maps or diagrams',
    'The one who draws diagrams or uses visual aids',
    'You remember the melody and visualize the music video',
    'Using color-coded calendars and visual planners',
    'Recalling visual scenes and characters',
    'Watch someone perform the dance and mimic their movements',
    'Watch someone perform the dance and mimic their movements',
  ]

  const answerB = [
    'Repeat the numbers out loud',
    'Hearing the text read aloud or discussing it with others',
    'Listening to audio guides or local stories',
    'Repeating the name several times',
    'Explaining the material to someone else',
    'The one who talks and shares ideas',
    'You sing or hum the song',
    'Talking through your tasks with someone',
    'Discussing the story with friends or retelling it',
    'Listen to dance instructions or count beats aloud',
    'Listen to dance instructions or count beats aloud',
  ]

  const answerC = [
    'Write the numbers down',
    'Taking detailed notes and highlighting important points',
    'Reading travel guides and online articles',
    'Writing the name down',
    'Reading and rereading the textbook',
    'The one who takes notes and summarizes the discussion',
    'You read the lyrics and analyze the meaning',
    'Making detailed written lists',
    'Reading the story again or reviewing notes',
    'Read written instructions and practice step-by-step',
    'Read written instructions and practice step-by-step',
  ]

  const answerD = [
    'Act them out with your fingers',
    'Moving around or using gestures to understand the content',
    'Exploring the city and getting a hands-on experience',
    'Shaking hands or doing something physical when you meet them',
    'Practicing with flashcards or doing hands-on experiments',
    'The one who demonstrates or acts out concepts',
    'You tap your fingers or feet to the beat',
    'Organizing tasks by physical activities and movements',
    'Reenacting scenes or physically acting out parts of the story',
    'Experiment and learn by doing, even if it means making mistakes',
    'Experiment and learn by doing, even if it means making mistakes',
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.outer}>
          <View style={{
          width: progress,
          height: 5,
          backgroundColor: 'powderblue',
        }}></View>
        </View>
        <Text style={styles.title}>Learning Style Test</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.question}>{questions[question]}</Text>
        <TouchableOpacity
          style={styles.answerButton}
          onPress={() => {visual.current++; setQuestion(question + 1)}}
        >
          <Text style={styles.answerText}>{answerA[question]}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.answerButton}
          onPress={() => {auditory.current++; setQuestion(question + 1)}}
        >
          <Text style={styles.answerText}>{answerB[question]}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.answerButton}
          onPress={() => {read.current++; setQuestion(question + 1)}}
        >
          <Text style={styles.answerText}>{answerC[question]}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.answerButton}
          onPress={() => {kinesthetic.current++; setQuestion(question + 1)}}
        >
          <Text style={styles.answerText}>{answerD[question]}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if(question > 0)
              setQuestion(question - 1);
          }}
        >
          <Text style={styles.backText}><Icon name="back" size={backSize} color="black" />{backQuestion}</Text>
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
    justifyContent: 'center',
  },
  outer: {
    alignSelf: 'stretch',
  },
  inner: {
    width: '10%',
    height: 5,
    backgroundColor: 'blue',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    borderBottomWidth: 2,
    textAlign: 'center',
  },
  question: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  answerButton: {
    backgroundColor: 'lightgray',
    padding: 10,
    borderRadius: 5,
    margin: 5,
    alignItems: 'center',
  },
  answerText: {
    fontSize: 20,
  },
  backButton: {
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
  },
  backText: {
    fontSize: 20,
  }
});