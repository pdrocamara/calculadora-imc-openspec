import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard, Pressable } from 'react-native';

export default function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [classification, setClassification] = useState('');

  const calculateIMC = () => {
    const w = parseFloat(weight.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.'));

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      alert('Por favor, insira valores válidos para peso e altura.');
      return;
    }

    const result = w / (h * h);
    setBmi(result);

    if (result < 18.5) {
      setClassification('Abaixo do peso');
    } else if (result < 25) {
      setClassification('Peso normal');
    } else if (result < 30) {
      setClassification('Sobrepeso');
    } else {
      setClassification('Obesidade');
    }

    Keyboard.dismiss();
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>Calculadora de IMC</Text>

        <TextInput
          style={styles.input}
          placeholder="Peso (kg) - ex: 70"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />

        <TextInput
          style={styles.input}
          placeholder="Altura (m) - ex: 1,75"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
        />

        <TouchableOpacity style={styles.button} onPress={calculateIMC}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>

        {bmi !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Seu IMC:</Text>
            <Text style={styles.resultValue}>{bmi.toFixed(2)}</Text>
            <Text style={styles.classification}>{classification}</Text>
          </View>
        )}
        
        <StatusBar style="auto" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 18,
    color: '#666',
  },
  resultValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  classification: {
    fontSize: 22,
    fontWeight: '500',
    marginTop: 5,
  },
});
