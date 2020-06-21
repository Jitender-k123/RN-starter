import React from 'react';
import {Text, StyleSheet, View} from 'react-native';

const ComponentsScreen = () => {
    const name = "Jitender K"
    return (
    <View>
    <Text style = {styles.textStyle}> Greeting started with React Native </Text>
    <Text style = {styles.subTextStyle}>My name is {name}</Text>
    </View>)
}

const styles = StyleSheet.create ({
    textStyle: {
        fontSize: 45
    }, 
    subTextStyle: {
        fontSize: 20
    }
});

export default ComponentsScreen