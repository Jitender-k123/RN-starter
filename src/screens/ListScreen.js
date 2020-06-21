import React from 'react';
import {View, Text, StyleSheet, FlatList} from 'react-native';

const ListScreen = () => {
    const friends = [
        {name: 'Name #1', age: 20}, 
        {name: 'Name #2', age: 21}, 
        {name: 'Name #3', age: 22}, 
        {name: 'Name #4', age: 23}, 
        {name: 'Name #5', age: 24}, 
        {name: 'Name #6', age: 25}, 
        {name: 'Name #7', age: 26}, 
        {name: 'Name #8', age: 27}, 
        {name: 'Name #9', age: 28}, 
        {name: 'Name #10', age: 29}
        // {name: 'Name #1', key: '1'}, 
        // {name: 'Name #2', key: '2'}, 
        // {name: 'Name #3', key: '3'}, 
        // {name: 'Name #4', key: '4'}, 
        // {name: 'Name #5', key: '5'}, 
        // {name: 'Name #6', key: '6'}, 
        // {name: 'Name #7', key: '7'}, 
        // {name: 'Name #8', key: '8'}, 
        // {name: 'Name #9', key: '9'}, 
        // {name: 'Name #10', key: '10'}
    ]
    return <FlatList 
        // horizontal
        // showsHorizontalScrollIndicator = {false}
        keyExtractor = {friends => friends.name}
        data = {friends}
        renderItem = { ({item}) => {
            // element === {item = {name: 'Name #1'}, index = 0}
            return (
            <Text style = {styles.textStyle}> 
            {item.name} - {item.age} 
            </Text>);
        }
        }
    />
}

const styles = StyleSheet.create ({
    textStyle: {
        marginVertical: 20
    }
})

export default ListScreen