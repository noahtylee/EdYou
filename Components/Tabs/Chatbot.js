import { StatusBar } from 'expo-status-bar';
import React, {useState, useEffect } from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/Ionicons';
import Icon3 from 'react-native-vector-icons/Entypo';
import axios from 'axios';

export default Dashboard = ({navigation}) => {

  const [data, setData] = useState([]);
  const apiKey = '[REDACTED]';
  const apiUrl = 'https://api.openai.com/v1/engines/text-davinci-002/completions';
  const [textInput, setTextInput] = useState('');

  const handleSend = async () => {
    console.log('here');
    const prompt = textInput;
    const response = await axios.post(apiUrl, {
        prompt: prompt,
        max_tokens: 1024,
        temperature: 0.5,
    }, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        }
    })
    const text = response.data.choices[0].text;
    setData([...data, {type: 'user', 'text': textInput}, {type: 'bot', 'text': text}]);
    setTextInput('');
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.titleReal}>Tutor Bot</Text>
      </View>
      <View style={styles.content}>
        <FlatList 
            data={data}
            keyExtractor={(item, index) => index.toString()}
            style={styles.body}
            renderItem={({item}) => (
                <View style={styles.message}>
                    <Text style={{fontWeight: 'bold', color: item.type === 'user' ? 'green': 'red'}}>{item.type === 'user' ? 'You' : 'Bot'}</Text>
                    <Text style={styles.bot}>{item.text}</Text>
                </View>
            )}
        />
        <TextInput 
            style={styles.input}
            value={textInput}
            onChangeText = {text => setTextInput(text)}
            placeholder="Ask me anything"
        />
        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Text style={styles.buttonText}>Submit</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginRight: 'auto',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 28,
    marginBottom: 20,
    marginTop: 70,
  },
  input: {
    borderWidth: 2,
    borderColor: 'black',
    width: '90%',
    height: 60,
    marginBottom: 10,
    borderRadius: 10,
  },
  button: {
    width: '90%',
    heigtt: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  buttonText: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  message: {
    flexDirection: 'row',
    padding: 10,
  },
  body: {
    width: '100%',
    margin: 10,
  },
  bot: {
    fontSize: 16,
  },
  titleReal: {
    fontSize: 40,
    fontWeight: 'bold',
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