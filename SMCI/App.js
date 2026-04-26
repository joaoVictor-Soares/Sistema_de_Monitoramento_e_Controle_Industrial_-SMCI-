// =============================================== //
// AUTOR: João Victor da Silva Neves Soares        //
// =============================================== //
import { StatusBar } from 'expo-status-bar';
import { Text, View, ActivityIndicator, SectionList, TextInput, Button } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import Box from './components/Box';
import styles from './styles/styles'; 
import stylesBox from './styles/stylesBox';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [maquinas, setMaquinas] = useState([]);
  const [supervisor, setSupervisor] = useState("")
  const [logado, setLogado] = useState(false)
  const [mensagem, setMensagem] = useState("DIGITE SEU NOME PARA COMEÇAR")

  useEffect(() => {
    if(logado){
      setTimeout(() => {
      const dadosOperacionais = [
        {
          local: "Usinagem",
          data: [
            { id: 1, maquina: "Torno CNC - Tn 01" },
            { id: 2, maquina: "Fresa CNC - Fr 02" },
            { id: 3, maquina: "Retífica Cilíndrica - Rt 07" },
            { id: 4, maquina: "Centro de Usinagem - CenU 06" }
          ]
        },
        {
          local: "Pintura",
          data: [
            { id: 1, maquina: "Cabine de Pintura Eletrostática - CP 01" },
            { id: 2, maquina: "Estufa de Cura Linear - Est 05" },
            { id: 3, maquina: "Robô de Pintura - RP 02" },
            { id: 4, maquina: "Tanque de Desengraxante - Tq 03" }
          ]
        },
        {
          local: "Montagem Final",
          data: [
            { id: 1, maquina: "Linha de Montagem Modular - LM 10" },
            { id: 2, maquina: "Apertadeira Eletrônica - ApE 04" },
            { id: 3, maquina: "Bancada de Teste Hidráulico - BT 01" },
            { id: 4, maquina: "Prensa de Montagem - PM 07" }
          ]
        },
        {
          local: "Produção",
          data: [
            { id: 1, maquina: "Injetora de Plástico - Inj 12" },
            { id: 2, maquina: "Extrusora de Perfil - Ext 03" },
            { id: 3, maquina: "Dobradeira CNC - Dob 08" },
            { id: 4, maquina: "Calandra Hidráulica - Cal 02" }
          ]
        }
      ];
      setLoading(false);
      setMaquinas(dadosOperacionais);
    }, 2000);
    }
  }, [logado]); 

  function verificaNome(){
    if(supervisor.length > 6){
      setLogado(true)
    }
    else{
      setMensagem("DIGITE UM NOME VÁLIDO")
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.mainContainer}>
        <StatusBar style="light" />
        
        {/* Cabeçalho do App */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>SISTEMA DE MONITORAMENTO E CONTROLE INDUSTRIAL</Text>
          <Text style={styles.textName}>SUPERVISOR: </Text>
          <TextInput
          style={styles.textInput}
          placeholder='NOME DO SUPERVISOR'
          value={supervisor}
          onChangeText={setSupervisor}
          />
          <Button title='VERIFICAR' onPress={() => verificaNome()}/>
        </View>
        
        <View style={{ flex: 1 }}> 
          {loading ? (
            <View style={styles.loadingContainer}>
              {logado ? (
                <View>
                  <ActivityIndicator size="large" color="#3B82F6" />
                  <Text style={styles.loadingText}>Conectando ao servidor da Produção...</Text>
                </View>
              ): (
                <View>
                  <Text style={styles.textLogado}>{mensagem}</Text>
                </View>
              )}
            </View>
          ) : (
            <SectionList
              sections={maquinas}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <Box>{item}</Box> 
              )}
              renderSectionHeader={({ section: { local } }) => (
                <View style={styles.sectionHeaderContainer}>
                  <Text style={styles.sectionHeaderText}>{local}</Text>
                </View>
              )}
              stickySectionHeadersEnabled={true}
              removeClippedSubviews={false}
              initialNumToRender={maquinas.length}
              contentContainerStyle={styles.listGrid} 

              contentContainerStyle={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'flex-start', 
              paddingHorizontal: '1%',     
            }}
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}