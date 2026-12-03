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
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

export default function LoginScreen({ onEntrar, onCadastro, onRecuperar }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function fazerLogin() {
    if (!email.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha seu e-mail e sua senha.');
      return;
    }

    setCarregando(true);
    try {
      await onEntrar(email, senha);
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

        <Text style={styles.slogan}>
          Organize seu dinheiro. Planeje seu futuro.
        </Text>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>BEM-VINDO DE VOLTA</Text>

          <Text style={styles.subtitulo}>
            Entre na sua conta para continuar.
          </Text>

          <Text style={styles.rotulo}>E-MAIL</Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Digite seu e-mail"
            placeholderTextColor="#75858C"
            style={styles.input}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
          />

          <Text style={styles.rotulo}>SENHA</Text>

          <TextInput
            value={senha}
            onChangeText={setSenha}
            placeholder="Digite sua senha"
            placeholderTextColor="#75858C"
            style={styles.input}
            secureTextEntry
            autoCapitalize="none"
          />

          <TouchableOpacity onPress={onRecuperar} style={styles.recuperar}>
            <Text style={styles.link}>Esqueceu sua senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, carregando && styles.botaoDesativado]}
            onPress={fazerLogin}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#102017" />
            ) : (
              <Text style={styles.botaoTexto}>ENTRAR</Text>
            )}
          </TouchableOpacity>

          <View style={styles.divisor} />

          <View style={styles.linha}>
            <Text style={styles.textoRodape}>Ainda não tem uma conta?</Text>
            <TouchableOpacity onPress={onCadastro}>
              <Text style={styles.link}> Cadastre-se</Text>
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
    padding: 23,
  },
  logo: {
    width: 115,
    height: 115,
  },
  nome: {
    color: '#E8ECEE',
    fontSize: 23,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  slogan: {
    color: '#89999F',
    fontSize: 10,
    marginTop: 8,
    marginBottom: 27,
  },
  formulario: {
    width: '100%',
    backgroundColor: '#1D272D',
    borderRadius: 10,
    padding: 20,
  },
  titulo: {
    color: '#E8ECEE',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  subtitulo: {
    color: '#819097',
    textAlign: 'center',
    fontSize: 10,
    marginTop: 8,
    marginBottom: 25,
  },
  rotulo: {
    color: '#9AA8AE',
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#11191E',
    color: '#E8ECEE',
    padding: 13,
    borderRadius: 6,
    fontSize: 11,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#303D44',
  },
  recuperar: {
    alignSelf: 'flex-end',
    marginTop: -8,
    marginBottom: 20,
  },
  link: {
    color: '#55B965',
    fontSize: 10,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#55B965',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: '#102017',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  divisor: {
    height: 1,
    backgroundColor: '#303D44',
    marginVertical: 18,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  textoRodape: {
    color: '#AAB5BA',
    fontSize: 10,
  },
  rodape: {
    color: '#718087',
    fontSize: 8,
    marginTop: 23,
  },
});