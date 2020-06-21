import React, {useReducer} from 'react';
import {Text, StyleSheet, View, Button} from 'react-native';

const reducer = (state, action) => {
    switch (action.type) {
        case 'increase': case 'decrease':
            return {...state, counter: state.counter + action.payload};
            break;
        default:
             state;
    }
    } 

const CounterScreen = () => {
    // todo: fix this
    // var counter = 0;
    const [state, dispatch] = useReducer(reducer, {counter: 0})    
    return (
    <View>
    <Button title = "Increase"
        onPress = {() => {
        dispatch({type: 'increase', payload: 1})
        }}
    />
    <Button title = "Decrease"
        onPress = {() => {
        dispatch({type: 'decrease', payload: -1})
        }}
    />
    <Text style = {styles.textStyle}> Counter value: {state.counter} </Text>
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

export default CounterScreen
