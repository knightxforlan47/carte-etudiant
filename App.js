import { StatusBar } from 'expo-status-bar';
import { Image , StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode='contain'
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.label}>Nom : <Text style={styles.value}>YOUSRI</Text></Text>
        <Text style={styles.label}>Prénom : <Text style={styles.value}>AKRAM</Text></Text>
        <Text style={styles.label}>Année universitaire : <Text style={styles.value}>2025 / 2026</Text></Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 24,
    },
  logo : {
      height: 150,
      width: 150,
      marginRight: 16,
  },
  schoolName : {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },
  info : {
    alignItems : 'flex-start' , 
    gap : 8 ,
  },
  label: {
    fontSize : 16 , 
    color : '#6b7280',
    fontWeight : '500' , 
  },
  value : {
    fontSize : 17 ,
    color : '#111827' ,
    fontWeight : 'bold',
  },
});