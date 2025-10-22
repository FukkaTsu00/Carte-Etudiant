import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image
            source={require('./assets/emsi.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.schoolName}>EMSI MAARIF</Text>
        </View>

        <Image
            source={require('./assets/morty.png')}
          style={styles.avatar}
        />

        <View>
          <Text style={styles.label}>
            Nom : <Text style={styles.value}>BAKKAR</Text>
          </Text>
          <Text style={styles.label}>
            Prénom : <Text style={styles.value}>ALAAEDDINE</Text>
          </Text>
          <Text style={styles.label}>
            Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
          </Text>
          <Text style={styles.label}>
            Niveau : <Text style={styles.value}>4ème année IIR</Text>
          </Text>
          
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '90%',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 200,
    height: 80,
  },
  schoolName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginVertical: 16,
    borderWidth: 2,
    borderColor: '#5ab30cff',
  },
 
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  value: {
    fontSize: 15,
    color: '#111827',
    fontWeight: 'bold',
  },
});
