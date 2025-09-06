import { StatusBar } from 'expo-status-bar';
import React, {useState} from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Entypo'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set, update } from 'firebase/database'
import { auth, database } from '../../FirebaseConfig';

export default Login = ({navigation}) => {
  const [first, onChangeFirst] = useState('');
  const [last, onChangeLast] = useState('');
  const [role, setRole] = useState('');
  const [email, onChangeEmail] = useState('');
  const [pass, onChangePass] = useState('');

  const handleSubmit = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      set(ref(database, 'users/' + auth.currentUser.uid), {
        firstName: first,
        lastName: last,
        role: role,
        class: false,
        email: email,
        password: pass,
      });
    } catch (error) {
      console.log(error);
    }
    if(role == 'Student') {
      navigation.navigate('TypeStart');
    } else {
      set(ref(database, 'classes/' + auth.currentUser.uid.substring(0, 5)), {
        code: auth.currentUser.uid.substring(0, 5)
      });
      navigation.navigate('TeacherClassroom');
    }
  }

  const roles = ["Student", "Teacher"];

  return (
    <View style={styles.container}>
        <Image style={styles.logo} source={require('C:/Users/noaht/ReactNative/EdYou/images/logo.png')} />
        <View style={styles.user}>
          <Icon style={styles.tabIconSelected} name="user" size={40} color="black" />
          <TextInput
            style={styles.input}
            onChangeText={onChangeFirst}
            value={first}
            placeholder="First Name"
            keyboardType="default"
          />
        </View>
        <View style={styles.user}>
          <Icon style={styles.tabIconSelected} name="user" size={40} color="black" />
          <TextInput
            style={styles.input}
            onChangeText={onChangeLast}
            value={last}
            placeholder="Last Name"
            keyboardType="default"
          />
        </View>
        <View style={styles.email}>
          <Icon3 style={styles.tabIconSelected} name="email" size={40} color="black" />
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
        <View style={styles.role}>
          <SelectDropdown
            data={roles}
            onSelect={(selectedItem, index) => {
              setRole(selectedItem);
            }}
            buttonTextAfterSelection={(selectedItem, index) => {
              // text represented after item is selected
              // if data array is an array of objects then return selectedItem.property to render after item is selected
              return selectedItem
            }}
            rowTextForSelection={(item, index) => {
              // text represented for each item in dropdown
              // if data array is an array of objects then return item.property to represent item in dropdown
              return item
            }}
            defaultButtonText='Click to Select Role'
          />
        </View>
        <TouchableOpacity style={styles.btn} onPress={ handleSubmit }>
            <Text style={styles.btnLabel}>Register</Text>
        </TouchableOpacity>
        <Text style={styles.extra} onPress={()=> navigation.navigate('Login') }>Already Have An Account? Login</Text>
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
  email: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  user: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  role: {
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
