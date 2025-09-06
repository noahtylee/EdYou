import React, {useState, useEffect} from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'

export default Fraction = ({navigation}) => {
  const [donut1, setDonut1] = useState(true);
  const [donut2, setDonut2] = useState(true);
  const [donut3, setDonut3] = useState(true);

  const donut1Toggle = () => {
    if(donut1) {
        setDonut1(false);
    } else {
        setDonut1(true);
    }
  }
  const donut2Toggle = () => {
    if(donut2) {
        setDonut2(false);
    } else {
        setDonut2(true);
    }
  }
  const donut3Toggle = () => {
    if(donut3) {
        setDonut3(false);
    } else {
        setDonut3(true);
    }
  }

  const donutsOn = () => {
    let count = 0;
    if(donut1)
        count++;
    if(donut2)
        count++;
    if(donut3)
        count++;
    return count;
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Dashboard')}>
        <Icon style={styles.headerIcon} name="back" size={80} color="black" />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Introduction to Fractions</Text>
      </View>
      <ScrollView>
        <View style={styles.content}>
          <Text style={styles.desc}>A fraction is a part of a whole.</Text>
          <Text style={styles.desc}>Imagine a box of donuts had 3 donuts but then you eat one. Now there are only 2 donuts left. How could you represent how many donuts are left compared to how many there were at the beginning?</Text>

          <View style={styles.donutContainer}>
              <TouchableOpacity style={donut1 ? styles.donutOn : styles.donutOff} onPress={donut1Toggle}>
                  <Image style={styles.logo} source={require('C:/Users/noaht/ReactNative/EdYou/images/donut.png')} />
              </TouchableOpacity>
              <TouchableOpacity style={donut2 ? styles.donutOn : styles.donutOff} onPress={donut2Toggle}>
                  <Image style={styles.logo} source={require('C:/Users/noaht/ReactNative/EdYou/images/donut.png')} />
              </TouchableOpacity>
              <TouchableOpacity style={donut3 ? styles.donutOn : styles.donutOff} onPress={donut3Toggle}>
                  <Image style={styles.logo} source={require('C:/Users/noaht/ReactNative/EdYou/images/donut.png')} />
              </TouchableOpacity>
          </View>

          <View style={styles.fractionContainer}>
              <Text style={styles.numerator}>
                  {donutsOn()}
              </Text>
              <Text style={styles.denominator}>
                  3
              </Text>
          </View>

          <Text style={styles.desc}>The example above represents this situation. Try clicking on the donuts to see how a fraction is made.</Text>
          <Text style={styles.desc}>The top number of the fraction is called a "numerator" and the bottom number is called a "denominator"</Text>
          <Text style={styles.desc}>Thought experiment: If there were 5 donuts in the box and now there are only 2 left, what would the fraction look like?</Text>

          <TouchableOpacity style={styles.interactButton}>
              <Text style={styles.buttonText} onPress={() => navigation.navigate('FractionQuiz')}>Go To Quiz</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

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
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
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
    textAlign: 'center',
  },
  headerIcon: {
    fontSize: 60,
  },
  desc: {
    fontSize: 15,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  donutContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderWidth: 2,
    margin: 10,
  },
  donutOn: {
    opacity: 1,
  },
  donutOff: {
    opacity: 0.5,
  },
  fractionContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  numerator: {
    fontSize: 40,
    fontWeight: 'bold',
    borderBottomWidth: 2,
  },
  denominator: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  logo: {
    width: 100,
    height: 100,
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