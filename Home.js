import {StatusBar} from 'expo-status-bar';
import React from 'react';
import {StyleSheet, Text, View, SectionList, TouchableOpacity, Button, Image} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import {datasource} from "./Data";

const getCardImage = (cardNumber) => {
    return 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_' + cardNumber + '-2x.png';
};

const Home = ({navigation}) => {
    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => navigation.navigate('Edit', {
                    key: item.key,
                    card: item.card,
                    index: index,
                    type: section.title
                })}>

                <Text style={styles.textStyle}>{item.key}</Text>

                <Image source={{uri: getCardImage(item.card)}}
                       style={styles.imageStyle}/>

            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({section: {title, icon, bgColor, textColor}}) => {
        return (
            <View style={[styles.headerStyle, {backgroundColor: bgColor}]}>
                <FontAwesome6 name={icon} size={20} color={textColor}/>
                <Text style={[styles.headerText, {color: textColor}]}>
                    {title}
                </Text>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.buttonStyle}>
                <Button title="Add Pokemon"
                    onPress={() => navigation.navigate('Add')}
                />
            </View>
            <SectionList
                contentContainerStyle={{padding: 10}}
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
            />
            <StatusBar style="auto"/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        marginTop: 40,
        marginBottom: 20,
    },

    buttonStyle: {
        marginHorizontal: 10,
        marginBottom: 5,
    },

    opacityStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        padding: 10,
        marginBottom: 5,
    },

    textStyle: {
        flex: 1,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'left',
    },

    imageStyle: {
        width: 150,
        height: 210,
    },

    headerStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        padding: 8,
        marginTop: 10,
        marginBottom: 5,
    },

    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
    },
});

export default Home;