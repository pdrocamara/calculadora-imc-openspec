import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard, Pressable, ScrollView } from 'react-native';

export default function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [classification, setClassification] = useState('');

  const calculateIMC = () => {
    const w = parseFloat(weight.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.'));

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      alert('Por favor, insira valores válidos para peso (kg) e altura (cm).');
      return;
    }

    const result = w / ((h / 100) * (h / 100));
    setBmi(result);

    if (result < 18.5) {
      setClassification('Abaixo do peso normal');
    } else if (result < 25) {
      setClassification('Peso normal');
    } else if (result < 30) {
      setClassification('Excesso de peso');
    } else if (result < 35) {
      setClassification('Obesidade classe I');
    } else if (result < 40) {
      setClassification('Obesidade classe II');
    } else {
      setClassification('Obesidade classe III');
    }

    Keyboard.dismiss();
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <Text style={styles.title}>Calculadora de IMC</Text>

          <TextInput
            style={styles.input}
            placeholder="Peso (kg) - ex: 70"
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
            autoFocus={true}
            selectTextOnFocus={true}
          />

          <TextInput
            style={styles.input}
            placeholder="Altura (cm) - ex: 175"
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
            selectTextOnFocus={true}
          />

          <TouchableOpacity style={styles.button} onPress={calculateIMC}>
            <Text style={styles.buttonText}>Calcular</Text>
          </TouchableOpacity>

          {bmi !== null && (
            <>
              <View style={styles.resultContainer}>
                <Text style={styles.resultLabel}>Seu IMC:</Text>
                <Text style={styles.resultValue}>{bmi.toFixed(2)}</Text>
                <Text style={styles.classification}>{classification}</Text>
              </View>

              <View style={styles.table}>
                <View style={[styles.tableRow, styles.tableHeader]}>
                  <Text style={styles.tableHeaderText}>IMC</Text>
                  <Text style={styles.tableHeaderText}>Classificação</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>Menor que 18,5</Text>
                  <Text style={styles.tableCell}>Abaixo do peso normal</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>18,5 - 24,9</Text>
                  <Text style={styles.tableCell}>Peso normal</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>25,0 - 29,9</Text>
                  <Text style={styles.tableCell}>Excesso de peso</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>30,0 - 34,9</Text>
                  <Text style={styles.tableCell}>Obesidade classe I</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>35,0 - 39,9</Text>
                  <Text style={styles.tableCell}>Obesidade classe II</Text>
                </View>
                <View style={styles.tableRow}>
                  <Text style={styles.tableCell}>≥ 40,0</Text>
                  <Text style={styles.tableCell}>Obesidade classe III</Text>
                </View>
              </View>
              <Text style={styles.tableCaption}>Classificação segundo a OMS a partir do IMC</Text>
            </>
          )}
          
          <StatusBar style="auto" />
        </View>
      </ScrollView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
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
    textAlign: 'center',
  },
  table: {
    marginTop: 30,
    width: '100%',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  tableHeader: {
    backgroundColor: '#f8f8f8',
  },
  tableHeaderText: {
    flex: 1,
    fontWeight: 'bold',
    color: '#333',
  },
  tableCell: {
    flex: 1,
    color: '#666',
    fontSize: 14,
  },
  tableCaption: {
    marginTop: 10,
    marginBottom: 20,
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
