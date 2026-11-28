import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Add = ({navigation}) => {

    const [pokemon, setPokemon] = useState('');
    const [card, setCard] = useState('');
    const [type, setType] = useState('Fire');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add New Pokemon</Text>

            <Text style={styles.label}> Pokemon Name: </Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Pikachu"
                onChangeText={(value) => setPokemon(value)}
            />

            <Text style={styles.label}> Card Number: </Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. 25"
                keyboardType="numeric"
                onChangeText={(value) => setCard(value)}
            />

            <Text style={styles.label}> Pokemon Type: </Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(text) => setType(text)}>
                    <Picker.Item label="Fire" value="Fire" />
                    <Picker.Item label="Water" value="Water" />
                    <Picker.Item label="Electric" value="Electric" />
                    <Picker.Item label="Grass" value="Grass" />
                </Picker>
            </View>

            <View style={styles.buttonBox}>
                <Button title='Submit'
                        color='green'
                        onPress={() => {
                            let item = {key: pokemon, card: card};
                            let indexnum = 0;

                            if (type == "Fire") {
                                indexnum = 0;
                            }
                            else if (type == "Water") {
                                indexnum = 1;
                            }
                            else if (type == "Electric") {
                                indexnum = 2;
                            }
                            else if (type == "Grass") {
                                indexnum = 3;
                            }

                            datasource[indexnum].data.push(item);
                            navigation.navigate("Home");
                        }}
                />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        padding: 15,
        backgroundColor: '#e8f5e9',      // light green = ADD screen
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'white',
        backgroundColor: 'green',
        padding: 10,
        marginBottom: 15,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'darkgreen',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: 'green',
        backgroundColor: 'white',
        padding: 8,
        fontSize: 16,
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: 'green',
        backgroundColor: 'white',
    },
    buttonBox: {
        marginTop: 20,
    },
});

export default Add;
