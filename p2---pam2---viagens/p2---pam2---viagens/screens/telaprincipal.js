import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, Alert, Keyboard } from 'react-native';
import * as Location from 'expo-location';
import { salvarCheckin } from '../database';

export default function TelaPrincipal() {
  const [nomeLugar, setNomeLugar] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erroMsg, setErroMsg] = useState(null);
  const [sucesso, setSucesso] = useState(false);

const fazerCheckin = async () => {
  Keyboard.dismiss(); 

  if (!nomeLugar.trim()) {
    alert('Por favor, digite o nome do lugar!');
    return;
  }

    setCarregando(true);
    setErroMsg(null);
    setSucesso(false);
    
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErroMsg('Permissão de localização negada.');
      setCarregando(false);
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      salvarCheckin(nomeLugar, location.coords.latitude, location.coords.longitude);
      setSucesso(true);
      setNomeLugar(''); 
    } catch (error) {
      setErroMsg('Erro ao obter a localização atual.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Diário de Viagens</Text>
      <Text style={styles.subtitulo}>Registre os lugares incríveis que você visitou</Text>

      <TextInput
        style={styles.input}
        placeholder="Onde você está agora? (Ex: Praia, Restaurante...)"
        placeholderTextColor="#888"
        value={nomeLugar}
        onChangeText={setNomeLugar}
      />

      <TouchableOpacity style={styles.botao} onPress={fazerCheckin} disabled={carregando}>
        {carregando ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.textoBotao}>Fazer Check-in</Text>
        )}
      </TouchableOpacity>

      {sucesso && (
        <View style={styles.cardSucesso}>
          <Text style={styles.textoSucesso}>Check-in salvo no seu diário!</Text>
        </View>
      )}

      {erroMsg && <Text style={styles.textoErro}>{erroMsg}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#F8F9FA', 
    padding: 20 
    },
  titulo:{ 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#2C3E50', 
    marginBottom: 5 
    },
  subtitulo:{ 
    fontSize: 14, 
    color: '#7F8C8D', 
    marginBottom: 30, 
    textAlign: 'center' 
    },
  input:{ 
    width: '100%', 
    height: 50, 
    backgroundColor: '#FFF', 
    borderWidth: 1, 
    borderColor: '#BDC3C7', 
    borderRadius: 8, 
    paddingHorizontal: 15, 
    fontSize: 16, 
    marginBottom: 20, 
    color: '#333' 
    },
  botao:{ 
    backgroundColor: '#E67E22', 
    paddingVertical: 15, 
    width: '100%', 
    borderRadius: 8, 
    elevation: 2, 
    alignItems: 'center' 
    },
  textoBotao:{ 
    color: '#FFF', 
    fontSize: 16, 
    fontWeight: 'bold' 
    },
  cardSucesso:{ 
    marginTop: 20, 
    backgroundColor: '#D4EDDA', 
    padding: 15, 
    borderRadius: 8, 
    width: '100%', 
    alignItems: 'center' 
    },
  textoSucesso:{ 
    color: '#155724', 
    fontWeight: 'bold' 
    },
  textoErro:{ 
    color: '#721C24', 
    marginTop: 20, 
    fontWeight: 'bold' 
    }
});