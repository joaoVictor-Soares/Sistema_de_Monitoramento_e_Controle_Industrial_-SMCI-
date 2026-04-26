import React from "react";
import { useState } from "react";
import PropTypes from "prop-types";
import { View, Text, ActivityIndicator, Switch, TouchableOpacity } from "react-native"
import stylesBox from "../styles/stylesBox";
import CustomModal from "./Modal";

export default function Box({ children }){
    const [operando, setOperando] = useState(true)
    const [modalVisible, setModalVisible] = useState(false)

    function manutencao(){
        setModalVisible(true)
        setOperando(false)
    }

    return(
        <View style={stylesBox.box}>
            <Text style={stylesBox.boxText}>{children.maquina}</Text>
            {operando ? (
                <View>
                    <ActivityIndicator size="large" color="#31b428" />
                    <Text>OPERANDO</Text>
                </View>
            ): (
                <View>
                    <ActivityIndicator size="large" color="#cf2020" />
                    <Text>DESLIGADA</Text>
                </View>
            )}
            <Switch
            value={operando}
            onValueChange={(value) => setOperando(value)}
            trackColor={{ false: "#767577", true: "#36d71e"}}
            />

            <TouchableOpacity
            onPress={() => manutencao()}
            style={stylesBox.btnManutencao}
            >
                <Text style={stylesBox.textManutencao}>MANUTENÇÃO</Text>
            </TouchableOpacity>

            {modalVisible ? (
                <CustomModal
                children={children}
                visivel={modalVisible}
                onClose={() => setModalVisible(false)}
                />
            ):(
                <View></View>
            )}
        </View>
    )
}
Box.propTypes = {
    children: PropTypes.node.isRequired,
}