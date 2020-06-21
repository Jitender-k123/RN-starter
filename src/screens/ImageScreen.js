import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import ImageDetails from './components/ImageDetails';

const ImageScreen = () => {
    return <View>
    <ImageDetails  title = "Forest" 
    imageScore = "9"
    imageSource = {require('../../assets/forest.jpg')}/>
    <ImageDetails title = "Beach" 
    imageScore = "7"
    imageSource = {require('../../assets/beach.jpg')}/>
    <ImageDetails title = "Mountain"  
    // imageScore = "8"
    imageScore = {8}
    imageSource = {require('../../assets/mountain.jpg')}/>
    </View>
}

const style = StyleSheet.create({});

export default ImageScreen