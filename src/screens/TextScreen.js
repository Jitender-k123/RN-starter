import React, {useState} from 'react';
import {Text, StyleSheet, View, TextInput} from 'react-native';
import { WorldAlignment } from 'expo/build/AR';

const TextScreen = () => {
    const [name, setName] = useState('')
    return (
        <View>
        <Text> Enter your name:  </Text>
            <TextInput 
            style = {style.input}
            autoCapitalize = "words"
            autoCompleteType = {false}
            value = {name}
            onChangeText = {newValue => setName(newValue)}
            />
            <Text> My name: {name} </Text>
            {name.length < 5 ? <Text> Text input should be greater than 5</Text> : null}
        </View>
    )
}

const style = StyleSheet.create({
    input: {
        margin: 15,
        borderColor: 'black',
        borderWidth: 1
    }
});

export default TextScreen