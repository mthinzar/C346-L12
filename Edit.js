import React, {useState} from 'react';
import {View, Text, TextInput, Button, StyleSheet, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Edit = ({navigation, route}) => {

    const [pokemon, setPokemon] = useState(route.params.key);
    const [card, setCard] = useState(route.params.card.toString());
    const [type, setType] = useState(route.params.type);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Pokemon</Text>
            <Text style={styles.subtitle}>Type: {route.params.type}</Text>

            <Text style={styles.label}> Pokemon Name: </Text>
            <TextInput value={pokemon}
                       style={styles.input}
                       onChangeText={(value) => setPokemon(value)}
            />

            <Text style={styles.label}> Card Number: </Text>
            <TextInput value={card}
                       style={styles.input}
                       keyboardType="numeric"
                       onChangeText={(value) => setCard(value)}
            />

            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button title='Save'
                            color='royalblue'
                            onPress={() => {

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

                                datasource[indexnum].data[route.params.index].key = pokemon;
                                datasource[indexnum].data[route.params.index].card = card;

                                navigation.navigate("Home");
                            }}
                    />
                </View>

                <View style={styles.buttonBox}>
                    <Button title='Delete'
                            color='red'
                            onPress={() => {

                                let indexnum = 0;

                                if (route.params.type == "Fire") {
                                    indexnum = 0;
                                }
                                else if (route.params.type == "Water") {
                                    indexnum = 1;
                                }
                                else if (route.params.type == "Electric") {
                                    indexnum = 2;
                                }
                                else if (route.params.type == "Grass") {
                                    indexnum = 3;
                                }

                                Alert.alert('Confirm Delete', 'Are you sure?', [
                                    {
                                        text: 'Yes', onPress: () => {
                                            datasource[indexnum].data.splice(route.params.index, 1);
                                            navigation.navigate('Home');
                                        }
                                    },
                                    {text: 'No'}
                                ]);
                            }}
                    />
                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        padding: 15,
        backgroundColor: '#e3f2fd',      // light blue = EDIT screen
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'white',
        backgroundColor: 'royalblue',
        padding: 10,
    },
    subtitle: {
        fontSize: 14,
        fontStyle: 'italic',
        textAlign: 'center',
        color: 'royalblue',
        marginTop: 5,
        marginBottom: 15,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'navy',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: 'royalblue',
        backgroundColor: 'white',
        padding: 8,
        fontSize: 16,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    buttonBox: {
        flex: 1,
        marginHorizontal: 5,
    },
});

export default Edit;
