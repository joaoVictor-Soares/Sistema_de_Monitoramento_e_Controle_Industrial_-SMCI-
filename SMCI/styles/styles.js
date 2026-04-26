import { StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F0F4F8', 
  },
  header: {
    backgroundColor: '#1E293B', 
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  textName: {
    color:'#ffffff',
    paddingTop: 20
  },
  textLogado:{
    fontSize: 20,
  },
  textInput:{
    width: '100%',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
    color: '#000000',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    textAlignVertical: 'top', 
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 15,
    color: '#64748B',
    fontSize: 15,
    fontWeight: '500',
  },
  listGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingBottom: 30,
  },
   sectionHeaderContainer: {
    width: screenWidth, 
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderLeftWidth: 6,
    borderLeftColor: '#3B82F6', 
    marginLeft: -10, 
    marginTop: 15,
    marginBottom: 10,
  },
  sectionHeaderText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#334155',
    textTransform: 'uppercase',
  },
});