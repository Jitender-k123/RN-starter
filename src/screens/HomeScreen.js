import React from "react";
import { Text, StyleSheet, View, Button, TouchableOpacity } from "react-native";

// const HomeScreen = props => {
const HomeScreen = ({navigation}) => {
  return <View style = {styles.viewStyle}>
     <Text style={styles.text}>Hello Dear</Text>
     <Button 
        onPress = {() => navigation.navigate('Components')}
        title = "Go to Components Demo "
     />
     <Button 
        onPress = {() => navigation.navigate('List')}
        title = "Go to List Demo "
     />
     <Button 
        onPress = {() => navigation.navigate('ImageScreen')}
        title = "Go to Image Screen Demo "
     />
     <Button 
        onPress = {() => navigation.navigate('CounterScreen')}
        title = "Go to Counter Screen Demo "
     />
      <Button 
        onPress = {() => navigation.navigate('ColorScreen')}
        title = "Go to Color Screen Demo "
     />
     <Button 
        onPress = {() => navigation.navigate('SquareScreen')}
        title = "Go to Color SquareScreen Demo "
     />
     <Button
        onPress = {() => navigation.navigate('TextScreen')}
        title = "Go to TextScreen Demo"
     />
      <Button
        onPress = {() => navigation.navigate('BoxScreen')}
        title = "Go to BoxScreen Demo"
      />
      <Button
        onPress = {() => navigation.navigate('LayoutScreen')}
        title = "Go to BoxScreen Exercise"
      />

     {/* <TouchableOpacity onPress = {() => props.navigation.navigate('List')}>
     <Text> Go to List Demo</Text>
     <Text> Go to List Demo</Text>
     <Text> Go to List Demo</Text>
     </TouchableOpacity> */}
    </View>
};

const styles = StyleSheet.create({
  text: {
        fontSize: 30
  },
  viewStyle: {
             alignItems: 'center'
  }
});

export default HomeScreen;

