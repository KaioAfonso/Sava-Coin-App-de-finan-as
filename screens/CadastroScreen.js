import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

export default function CadastroScreen({ onVoltar, onCadastrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha || !confirmarSenha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('E-mail inválido', 'Digite um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert(
        'Senha inválida',
        'A senha precisa ter pelo menos 6 caracteres.'
      );
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    setCarregando(true);
    try {
      await onCadastrar({
        nome: nome.trim(),
        email: email.trim().toLowerCase(),
        senha,
      });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../assets/logo.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.nome}>SAVE COIN</Text>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>CRIAR CONTA</Text>

          <Text style={styles.subtitulo}>
            Preencha seus dados para começar.
          </Text>

          <Text style={styles.rotulo}>NOME COMPLETO</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome"
            placeholderTextColor="#75858C"
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
          />

          <Text style={styles.rotulo}>E-MAIL</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor="#75858C"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.rotulo}>SENHA</Text>
          <TextInput
            style={styles.input}
            placeholder="Crie uma senha"
            placeholderTextColor="#75858C"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <Text style={styles.rotulo}>CONFIRMAR SENHA</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite novamente sua senha"
            placeholderTextColor="#75858C"
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
            secureTextEntry
          />

          <TouchableOpacity
            style={[styles.botao, carregando && styles.botaoDesativado]}
            onPress={cadastrar}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#102017" />
            ) : (
              <Text style={styles.botaoTexto}>CADASTRAR</Text>
            )}
          </TouchableOpacity>

          <View style={styles.linha}>
            <Text style={styles.texto}>Já possui uma conta?</Text>
            <TouchableOpacity onPress={onVoltar}>
              <Text style={styles.link}> Entrar</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.rodape}>SAVE COIN © 2026</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11171B',
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },
  logo: {
    width: 85,
    height: 85,
    marginBottom: 5,
  },
  nome: {
    color: '#E8ECEE',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 20,
  },
  formulario: {
    width: '100%',
    backgroundColor: '#1D272D',
    borderRadius: 10,
    padding: 19,
  },
  titulo: {
    color: '#E8ECEE',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#819097',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 20,
  },
  rotulo: {
    color: '#9AA8AE',
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#11191E',
    color: '#E8ECEE',
    padding: 12,
    borderRadius: 6,
    fontSize: 11,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#303D44',
  },
  botao: {
    backgroundColor: '#55B965',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 5,
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: '#102017',
    fontWeight: 'bold',
    fontSize: 11,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  texto: {
    color: '#AAB5BA',
    fontSize: 10,
  },
  link: {
    color: '#55B965',
    fontSize: 10,
    fontWeight: 'bold',
  },
  rodape: {
    color: '#718087',
    fontSize: 8,
    marginTop: 18,
  },
});
