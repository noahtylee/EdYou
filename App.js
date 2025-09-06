import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { NavigationContainer } from "@react-navigation/native";
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Login from "./Components/Welcome/Login.js";
import Register from "./Components/Welcome/Register.js";
import TypeStart from "./Components/Type/TypeStart.js";
import TypeTest from "./Components/Type/TypeTest.js";
import TestStart from "./Components/Diagnostic/TestStart.js"
import TestDone from "./Components/Diagnostic/TestDone.js"
import Test from "./Components/Diagnostic/Test.js";
import Dashboard from "./Components/Tabs/Dashboard.js"
import FractionVisual from "./Components/Lessons/FractionVisual.js"
import FractionRead from "./Components/Lessons/FractionRead.js"
import FractionKin from "./Components/Lessons/FractionKin.js"
import Unit from "./Components/Lessons/Unit.js"
import Explore from "./Components/Lessons/Explore.js"
import Classroom from "./Components/Tabs/Classroom.js"
import Settings from "./Components/Tabs/Settings.js"
import TeacherClassroom from "./Components/Tabs/Teacher/TeacherClass.js"
import TeacherAssign from "./Components/Tabs/Teacher/TeacherAssign.js"
import TeacherSettings from "./Components/Tabs/Teacher/TeacherSettings.js"
import FractionQuiz from "./Components/Quizzes/FractionQuiz.js"
import QuizDone from "./Components/Quizzes/QuizDone.js"
import Chatbot from "./Components/Tabs/Chatbot.js"

const Stack = createNativeStackNavigator();

export default App = () => {
  return (
    <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Register"
        component={Register}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TypeStart"
        component={TypeStart}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TypeTest"
        component={TypeTest}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TestStart"
        component={TestStart}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Test"
        component={Test}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TestDone"
        component={TestDone}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FractionVisual"
        component={FractionVisual}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FractionRead"
        component={FractionRead}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FractionKin"
        component={FractionKin}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Unit"
        component={Unit}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Explore"
        component={Explore}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Classroom"
        component={Classroom}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TeacherClassroom"
        component={TeacherClassroom}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TeacherAssign"
        component={TeacherAssign}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TeacherSettings"
        component={TeacherSettings}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FractionQuiz"
        component={FractionQuiz}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="QuizDone"
        component={QuizDone}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Chatbot"
        component={Chatbot}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  </NavigationContainer>
  );
}  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  }
})