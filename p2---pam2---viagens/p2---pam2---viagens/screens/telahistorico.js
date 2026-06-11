import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { buscarCheckins } from '../database';

export default function TelaHistorico() {
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const isFocused = useIsFocused();

  const carregarDados = () => {
    setCarregando(true);
    buscarCheckins((dados) => {
      setHistorico(dados);
      setCarregando(false);
    });
  };

  useEffect(() => {
    if (isFocused) {
      carregarDados();
    }
  }, [isFocused]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemLugar}>{item.nome}</Text>
      <Text style={styles.itemCoordenadas}>Lat: {item.latitude} | Lon: {item.longitude}</Text>
      <Text style={styles.itemData}>Visitado em: {item.data}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus Lugares Salvos</Text>
      
      <TouchableOpacity style={styles.botaoAtualizar} onPress={carregarDados}>
        <Text style={styles.textoBotao}>Atualizar Diário</Text>
      </TouchableOpacity>

      {carregando ? (
        <ActivityIndicator size="large" color="#E67E22" style={{ marginTop: 20 }} />
      ) : historico.length === 0 ? (
        <Text style={styles.textoVazio}>Nenhum local registrado ainda. Comece a viajar!</Text>
      ) : (
        <FlatList
          data={historico}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ 
    flex: 1, 
    backgroundColor: '#F8F9FA', 
    padding: 20 
    },
  titulo:{ 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#2C3E50', 
    marginBottom: 20, 
    textAlign: 'center', 
    marginTop: 20 
    },
  botaoAtualizar:{ 
    backgroundColor: '#34495E', 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginBottom: 15 
    },
  textoBotao:{ 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 16 
    },
  lista:{ 
    paddingBottom: 20 
    },
  card:{ 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 8, 
    marginBottom: 10, 
    elevation: 1, 
    borderLeftWidth: 5, 
    borderLeftColor: '#E67E22' 
    },
  itemLugar:{ 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#2C3E50', 
    marginBottom: 5 
    },
  itemCoordenadas:{ 
    fontSize: 13, 
    color: '#7F8C8D', 
    marginBottom: 5 
    },
  itemData:{ 
    fontSize: 12, 
    color: '#95A5A6', 
    textAlign: 'right' 
    },
  textoVazio:{ 
    color: '#7F8C8D', 
    textAlign: 'center', 
    marginTop: 40, 
    fontSize: 16 
    }
});