import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  box: {
    width: (width * 0.45), 
    minHeight: 180, 
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    marginVertical: 8,
    marginHorizontal: '2%', 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  
  boxText: {
    color: "#1E293B",
    fontWeight: "bold",
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  btnManutencao:{
    backgroundColor: '#1E293B',
    borderRadius: 10,
    padding: 2,
  },
  textManutencao:{
    color: '#ffffff'
  }
});