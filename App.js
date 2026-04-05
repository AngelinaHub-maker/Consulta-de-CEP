import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';

export default function App() {

  const [cep, setCep] = useState('');
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);

  const buscarCep = async () => {

    if (cep.length !== 8) {
      Alert.alert("Erro", "O CEP deve ter 8 números");
      return;
    }

    setLoading(true); 

    try {
      const resposta = await fetch(
        `https://viacep.com.br/ws/${cep}/json/`
      );

      const json = await resposta.json();

      if (json.erro) {
        Alert.alert("Erro", "CEP não encontrado");
        setDados(null);
        return;
      }

      setDados(json);

    } catch (erro) {
      Alert.alert("Erro", "Falha na conexão");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Consulta de CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP..."
        keyboardType="numeric"
        value={cep}
        onChangeText={(texto) => setCep(texto.replace(/[^0-9]/g, ''))}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarCep}>
        <Text style={styles.textoBotao}>Buscar</Text>
      </TouchableOpacity>


      {loading && (
        <ActivityIndicator size="large" color="#fff" />
      )}

      {/* RESULTADO */}
      {dados && !loading && (
        <View style={styles.card}>
          <Text style={styles.cidade}>{dados.localidade}</Text>

          <Text>Rua: {dados.logradouro}</Text>
          <Text>Bairro: {dados.bairro}</Text>
          <Text>Cidade: {dados.localidade}</Text>
          <Text>Estado: {dados.uf}</Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: 'center',
    backgroundColor: '#4facfe',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    width: '65%',
  },

  botao: {
    borderWidth: 2,
    borderColor: '#fff',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    width: '45%',
    marginBottom: 20,
    marginTop: 20,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    width: '95%',
    marginTop: 30,
  },

  cidade: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
}
);