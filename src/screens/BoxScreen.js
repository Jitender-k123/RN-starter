import React from 'react';
import {View, StyleSheet, Text} from 'react-native';

const BoxScreen = () => {
    return (
        <View style = {styles.viewStyle}>
            <Text style = {styles.textOne}> Child #1</Text>
            <Text style = {styles.textTwo}> Child #2</Text>
            <Text style = {styles.textThree}> Child #3</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    viewStyle: {
        borderWidth: 10,
        borderColor: 'black',
        // alignItems: 'center'
        // flexDirection: 'row',
        height: 200,
        justifyContent: 'flex-start'
    }, 
    textOne: {
        borderWidth: 3,
        borderColor: 'red',
        // marginVertical: 20,
        // marginHorizontal: 20,
        // margin: 20
        // flex: 3
        // alignSelf: 'center'
    },
    textTwo: {
        borderWidth: 3,
        borderColor: 'red',
        // flex: 1,
        // position: 'absolute',
        fontSize: 14,
        top: 1,
        ...StyleSheet.absoluteFillObject
    },
    textThree: {
        borderWidth: 3,
        borderColor: 'red',
        // flex: 2
    }
});

export default BoxScreen;