import React, { useState } from "react";
import { 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput, 
  Modal, 
  StyleSheet, 
  ActivityIndicator 
} from "react-native";

export default function CustomModal({ children, visivel, onClose }) {
  const [problema, setProblema] = useState("");
  const [carregando, setCarregando] = useState(false);

  function indicator() {
    setCarregando(true);
    setTimeout(() => {
      setCarregando(false);
      setProblema(""); 
      onClose();       
    }, 2000);
  }

  return (
    <Modal visible={visivel} transparent={true} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBody}>
          
          {!carregando ? (
            <View style={{ width: '100%' }}>
              <Text style={styles.title}>ALERTA DE MANUTENÇÃO</Text>
              
              <Text style={styles.subTitle}>
                Máquina: <Text style={{ fontWeight: 'bold' }}>{children?.maquina}</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Digite o problema observado"
                placeholderTextColor="#94a3b8"
                value={problema}
                onChangeText={setProblema}
                multiline={true}
                numberOfLines={3}
              />

              <TouchableOpacity style={styles.btnSend} onPress={indicator}>
                <Text style={styles.btnSendText}>ENVIAR SOLICITAÇÃO</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btnClose} onPress={onClose}>
                <Text style={styles.btnCloseText}>CANCELAR / FECHAR</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#3B82F6" />
              <Text style={styles.loadingText}>Enviando Solicitação...</Text>
            </View>
          )}

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBody: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ef4444', 
    textAlign: 'center',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 15,
    fontSize: 14,
    color: '#334155',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    textAlignVertical: 'top', 
    marginBottom: 20,
  },
  btnSend: {
    backgroundColor: '#3B82F6',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnSendText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  btnClose: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  btnCloseText: {
    color: '#64748b',
    fontWeight: '600',
    fontSize: 13,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    color: '#334155',
    fontWeight: '500',
  }
});