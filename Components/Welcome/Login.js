import { StatusBar } from 'expo-status-bar';
import React, {useState} from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Feather'
import { signInWithEmailAndPassword } from 'firebase/auth';
import { ref, onValue } from 'firebase/database'
import {auth, database} from '../../FirebaseConfig'

export default Login = ({navigation}) => {
  const [email, onChangeEmail] = useState('');
  const [pass, onChangePass] = useState('');

  const handleSubmit = async () => {
    if(email != '' || pass != '') {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
      } catch (error) {
        console.log(error);
      }
      const reference = ref(database, 'users/' + auth.currentUser.uid);
      onValue(reference, (snapshot) => {
        const data = snapshot.val();
        if(data.role == 'Student') {
          navigation.navigate('Dashboard');
        } else {
          navigation.navigate('TeacherClassroom');
        }
      });
    }
  }

  return (
    <View style={styles.container}>
        <Image style={styles.logo} source={require('C:/Users/noaht/ReactNative/EdYou/images/logo.png')} />
        <View style={styles.user}>
          <Icon style={styles.tabIconSelected} name="mail" size={40} color="black" />
          <TextInput
            style={styles.input}
            onChangeText={onChangeEmail}
            value={email}
            placeholder="Email"
            keyboardType="default"
          />
        </View>
        <View style={styles.pass}>
          <Icon2 style={styles.tabIconSelected} name="lock" size={40} color="black" />
          <TextInput
            style={styles.input}
            onChangeText={onChangePass}
            value={pass}
            secureTextEntry={true}
            placeholder="Password"
            keyboardType="default"
          />
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
            <Text style={styles.btnLabel}>Login</Text>
        </TouchableOpacity>
        <Text style={styles.extra}>Forgot Password?</Text>
        <Text style={styles.extra} onPress={()=> {navigation.navigate('Register'); }}>Don't Have an Account? Register Today!</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    height: '20%',
    width: '50%',
  },
  user: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  pass: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    height: 50,
    width: '70%',
    margin: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'grey',
    padding: 10,
    fontSize: 20,
    backgroundColor: '#fff',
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
  extra: {
    paddingTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: 'purple',
  }
});
