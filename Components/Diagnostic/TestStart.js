import { StatusBar } from 'expo-status-bar';
import React from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Animated } from 'react-native';

export default TypeAnim = ({navigation}) => {
    const opacity = React.useState(new Animated.Value(1))[0]
    function fadeOut() {
        Animated.timing(opacity, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true
        }).start(() => {navigation.navigate('Test')})
    }
    return (
      <TouchableOpacity activeOpacity={1} style={styles.container} onPress={fadeOut}>
        <Animated.View style={[{opacity}, styles.content]}>
          <Text style={styles.text}>Great! The following questions will test your math skills. Answer them to the best of your ability</Text>
        </Animated.View>
      </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 50,
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
  },
  input: {
    height: 50,
    width: 300,
    margin: 12,
    borderWidth: 2,
    padding: 10,
    fontSize: 20,
    borderRadius: 15,
    backgroundColor: '#fff',
  },
  btn: {
    backgroundColor: '#478eff',
    width: 100,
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
    textDecorationLine: 'underline',
  }
});
