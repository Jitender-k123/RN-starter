import React from "react";
import { View, StyleSheet } from "react-native";

const LayoutScreen = () => {
    return ( 
        < View style = { styles.viewStyle }>
        <View style = { styles.viewStyleOne }></View>
        <View style = { styles.viewStyleTwo }></View>
        <View style = { styles.viewStyleThree}></View>
        </View>);
};

const styles = StyleSheet.create({
    viewStyle: {
        borderWidth: 3,
        borderColor: 'black',
        flexDirection: "row",
        justifyContent: "space-evenly",
        height: 206
    },
    viewStyleOne: {
        height: 100,
        width: 100,
        backgroundColor: 'red',
    },
    viewStyleTwo: {
        // top: 100,
        // margin: 100,
        alignSelf: 'flex-end',
        height: 100,
        width: 100,
        backgroundColor: 'green',
    },
    viewStyleThree: {
        height: 100,
        width: 100,
        backgroundColor: 'purple',
    }
});

export default LayoutScreen;