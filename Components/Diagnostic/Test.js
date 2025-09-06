import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather'
import Icon2 from 'react-native-vector-icons/FontAwesome'
import Voice from '@react-native-voice/voice';
import { ref, update } from 'firebase/database'
import { auth, database } from '../../FirebaseConfig';
//import * as Speech from 'expo-speech'

export default Test = ({navigation}) => {
  let [started, setStarted] = useState(false);
  let [results, setResults] = useState([]);
  const [kinderQues, setCurrentKinder] = useState(0);
  const [firstQues, setCurrentFirst] = useState(0);
  const [secondQues, setCurrentSecond] = useState(0);
  const [thirdQues, setCurrentThird] = useState(0);
  const [fourthQues, setCurrentFourth] = useState(0);
  const [fifthQues, setCurrentFifth] = useState(0);
  const [sixthQues, setCurrentSixth] = useState(0);
  const score = useRef(0);
  const [accuracy, setAccuracy] = useState(false);
  const [errorMessage, setError] = useState("");

  useEffect(() => {
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechResults = onSpeechResults;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    }
  }, [kinderQues, firstQues, secondQues, thirdQues, fourthQues, fifthQues, sixthQues]);

  const onSpeechResults = (result) => {
    setResults(result.value);
    for (let i = 0; i < result.value.length; i++) {
      if(result.value[i].includes(getAnswer())) {
          if(score.current == 0) {
            console.log(score.current);
            score.current = score.current + 1;
            setCurrentKinder(kinderQues + 1);
            if(kinderQues >= 3) {
                update(ref(database, 'users/' + auth.currentUser.uid), {
                  level: 'kinder',
                });
                navigation.navigate('TestDone');
            }
            i = result.value.length;
          } else if(score.current == 1) {
            console.log("got to 1");
            score.current++;
              setCurrentFirst(firstQues + 1);
              if(firstQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'first',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          } else if(score.current == 2) {
            score.current++;
              setCurrentSecond(secondQues + 1);
              if(secondQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'second',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          } else if(score.current == 3) {
            score.current++;
              setCurrentThird(thirdQues + 1);
              if(thirdQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'third',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          } else if(score.current == 4) {
            score.current++;
              setCurrentFourth(fourthQues + 1);
              if(fourthQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'fourth',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          } else if(score.current == 5) {
            score.current++;
              setCurrentFifth(fifthQues + 1);
              if(fifthQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'fifth',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          } else if(score.current == 6) {
              setCurrentSixth(sixthQues + 1);
              if(sixthQues >= 3) {
                  update(ref(database, 'users/' + auth.currentUser.uid), {
                    level: 'sixth',
                  });
                  navigation.navigate('TestDone');
              }
              i = result.value.length;
          }
      } else if (i >= result.value.length - 1) {
        if(kinderQues > 3) {
          update(ref(database, 'users/' + auth.currentUser.uid), {
            level: 'kinder',
          });
          navigation.navigate('TestDone');
        }
        if (score.current > 0) {
          score.current--;
          setCurrentKinder(kinderQues + 0);
        } else {
          setCurrentKinder(kinderQues + 1);
        }
      }
    }
  };

  const onSpeechError = (error) => {
    console.log(error);
    setError("I didn't hear anything. Can you repeat what you said?")
  };

  const kinder = [
    'What comes after the number 3?',
    'What comes after 8?',
    'Which shape has three sides?',
    'What number comes before 5?'
  ];

  const kinderAnswers = [
    '4',
    '9',
    'triangle',
    '4'
  ]

  const first = [
    'What is 5 minus 3?',
    'If you have 4 apples and you eat 2, how many are left?',
    'What is 2 plus 4',
    'What is the next number in the sequence: 1, 3, 5, 7, __?'
  ];

  const firstAnswers = [
    '2',
    '2',
    '6',
    '9'
  ];

  const second = [
    'What shape has 4 sides and all sides are equal?',
    'How many tens are in the number 73?',
    'What is the value of the digit 6 in the number 864?',
    'What is 12 minus 8?'
  ];

  const secondAnswers = [
    'square',
    '7',
    '60',
    '4'
  ];

  const third = [
    'What is 8 times 7?',
    'What is 36 divided by 6?',
    'What is 25 plus 17?',
    'What is 1/4 of 20?'
  ];

  const thirdAnswers = [
    '56',
    '6',
    '42',
    '5'
  ];

  const fourth = [
    'What is the perimeter of a rectangle with a length of 8 units and a width of 5 units?',
    'A book has 28 pages. If you read 7 pages today and 12 pages tomorrow, how many pages are left?',
    'What is the area of a square with a side length of 6 units',
    'What is 2/5 of 50?'
  ];

  const fourthAnswers = [
    '26',
    '9',
    '36',
    '20'
  ];

  const fifth = [
    'What is 9/16 + 3/8?',
    'What is 3.4 times 6?',
    'What is 35% of 80?',
    'What is 215 divided by 5?'
  ];

  const fifthAnswers = [
    '15 / 16',
    '20.4',
    '28',
    '43'
  ];

  const sixth = [
    'What is the volume of a rectangular prism with dimensions 5 cm x 4 cm x 3 cm?',
    'What is the value of 7 raised to the power of 2?',
    'What is the value for x in the equation: 2x + 5 = 17?',
    'A bicycle travels at a speed of 15 km/h. How far can it travel in 4 hours?'
  ];

  const sixthAnswers = [
    '60',
    '49',
    '6',
    '60'
  ];

  const getQuestion = () => {
    if(score.current == 0) {
        return kinder[kinderQues];
    } else if(score.current == 1) {
        return first[firstQues];
    } else if(score.current == 2) {
        return second[secondQues];
    } else if(score.current == 3) {
        return third[thirdQues];
    } else if(score.current == 4) {
        return fourth[fourthQues];
    } else if(score.current == 5) {
        return fifth[fifthQues];
    } else if(score.current == 6){
        return sixth[sixthQues];
    }
  }

  const getAnswer = () => {
    if(score.current == 0) {
        return kinderAnswers[kinderQues];
    } else if(score.current == 1) {
        return firstAnswers[firstQues];
    } else if(score.current == 2) {
        return secondAnswers[secondQues];
    } else if(score.current == 3) {
        return thirdAnswers[thirdQues];
    } else if(score.current == 4) {
        return fourthAnswers[fourthQues];
    } else if(score.current == 5) {
        return fifthAnswers[fifthQues];
    } else if(score.current == 6) {
        return sixthAnswers[sixthQues];
    }
  }

  const startSpeechToText = async () => {
    await Voice.start("en_US");
    setStarted(true);
    setError("");
  };

  const stopSpeechToText = async () => {
    await Voice.stop();
    setStarted(false);
    //Speech.speak("hi");
  };

  const skip = () => {
    if(kinderQues > 2) {
      navigation.navigate('TestDone');
    }
    if (score.current > 0) {
      score.current--;
    } else {
      setCurrentKinder(kinderQues + 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{getQuestion()}</Text>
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
      <Text style={styles.question}>{errorMessage}</Text>
      <TouchableOpacity style={styles.btn} onPress={skip}>
            <Text style={styles.btnLabel}>Skip</Text>
        </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  btn: {
    backgroundColor: '#478eff',
    width: '70%',
    height: 50,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
  },
  btnLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Roboto',
  },
});