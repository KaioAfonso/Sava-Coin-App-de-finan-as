
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function RecuperarSenhaScreen({ onVoltar }) {

  const [email, setEmail] = useState('');

  function recuperar() {
    if (!email) {
      Alert.alert('Atenção', 'Informe seu e-mail.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Digite um e-mail válido.');
      return;
    }

    Alert.alert(
      'Solicitação recebida',
      'No sistema definitivo, você receberá instruções para recuperar sua senha.',
      [{ text: 'Voltar ao login', onPress: onVoltar }]
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <View style={styles.conteudo}>

        <Image
          source={require('../assets/logo.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.nome}>SAVE COIN</Text>

        <View style={styles.formulario}>

          <Text style={styles.titulo}>
            RECUPERAR SENHA
          </Text>

          <Text style={styles.subtitulo}>
            Esqueceu sua senha? Não se preocupe!
            Informe seu e-mail para iniciar a recuperação
            do acesso à sua conta.
          </Text>

          <Text style={styles.rotulo}>
            E-MAIL CADASTRADO
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor="#75858C"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.botao}
            onPress={recuperar}
          >
            <Text style={styles.botaoTexto}>
              RECUPERAR SENHA
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.voltar}
            onPress={onVoltar}
          >
            <Text style={styles.link}>
              ← Voltar para o login
            </Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.rodape}>
          SAVE COIN © 2026
        </Text>

      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#11171B'
  },

  conteudo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 23
  },

  logo: {
    width: 110,
    height: 110
  },

  nome: {
    color: '#E8ECEE',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 28
  },

  formulario: {
    width: '100%',
    backgroundColor: '#1D272D',
    borderRadius: 10,
    padding: 20
  },

  titulo: {
    color: '#E8ECEE',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 12
  },

  subtitulo: {
    color: '#89999F',
    fontSize: 10,
    lineHeight: 17,
    textAlign: 'center',
    marginBottom: 27
  },

  rotulo: {
    color: '#9AA8AE',
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 8
  },

  input: {
    backgroundColor: '#11191E',
    color: '#E8ECEE',
    padding: 13,
    borderRadius: 6,
    fontSize: 11,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#303D44'
  },

  botao: {
    backgroundColor: '#55B965',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center'
  },

  botaoTexto: {
    color: '#102017',
    fontSize: 10,
    fontWeight: 'bold'
  },

  voltar: {
    alignItems: 'center',
    marginTop: 22
  },

  link: {
    color: '#55B965',
    fontSize: 10,
    fontWeight: 'bold'
  },

  rodape: {
    color: '#718087',
    fontSize: 8,
    marginTop: 25
  }

});
