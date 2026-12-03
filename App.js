import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  ActivityIndicator,
  Text,
  Alert
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

import Header from './components/Header';
import BottomNav from './components/BottomNav';

import LoginScreen from './screens/LoginScreen';
import CadastroScreen from './screens/CadastroScreen';

import HomeScreen from './screens/HomeScreen';
import TransacaoScreen from './screens/TransacaoScreen';
import InvestScreen from './screens/InvestScreen';
import ProfileScreen from './screens/ProfileScreen';
import TipsScreen from './screens/TipsScreen';
import AnotacoesScreen from './screens/AnotacoesScreen';

import {
  iniciarBanco,
  autenticarUsuario,
  cadastrarUsuario
} from './database/db';

function AppContent() {
  const [logado, setLogado] = useState(false);
  const [tela, setTela] = useState('Início');
  const [tipoTransacao, setTipoTransacao] = useState('gasto');
  const [telaAcesso, setTelaAcesso] = useState('Login');
  const [menu, setMenu] = useState(false);
  const [bancoPronto, setBancoPronto] = useState(false);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    iniciarBanco()
      .then(() => setBancoPronto(true))
      .catch((error) => {
        console.error(error);
        Alert.alert('Erro no banco', 'Não foi possível iniciar o SQLite.');
      });
  }, []);

  async function entrar(email, senha) {
    try {
      const conta = await autenticarUsuario(email, senha);
      setUsuario(conta);
      setLogado(true);
      setTela('Início');
      setTelaAcesso('Login');
    } catch (error) {
      Alert.alert('Erro ao entrar', error.message);
    }
  }

  async function cadastrar(dados) {
    try {
      const novaConta = await cadastrarUsuario(dados);
      setUsuario(novaConta);
      setLogado(true);
      setTela('Início');
      setTelaAcesso('Login');
    } catch (error) {
      Alert.alert('Erro no cadastro', error.message);
    }
  }

  function sair() {
    setLogado(false);
    setUsuario(null);
    setTelaAcesso('Login');
    setMenu(false);
  }

  function abrirTela(nome, param = null) {
    if (nome === 'Sair') {
      sair();
      return;
    }

    if (nome === 'Transacao' && param) {
      setTipoTransacao(param);
    }

    setTela(nome);
    setMenu(false);
  }

  if (!bancoPronto) {
    return (
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.carregando}>
        <StatusBar backgroundColor="#11171B" barStyle="light-content" />
        <ActivityIndicator size="large" color="#55B965" />
        <Text style={styles.textoCarregando}>Preparando o SAVE COIN...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'right', 'left']} style={styles.container}>
      <StatusBar backgroundColor="#11171B" barStyle="light-content" />

      {!logado ? (
        <>
          {telaAcesso === 'Login' ? (
            <LoginScreen
              onEntrar={entrar}
              onCadastro={() => setTelaAcesso('Cadastro')}
              onRecuperar={() => Alert.alert('Aviso', 'Crie uma nova conta caso tenha esquecido a senha.')}
            />
          ) : (
            <CadastroScreen
              onVoltar={() => setTelaAcesso('Login')}
              onCadastrar={cadastrar}
            />
          )}
        </>
      ) : (
        <>
          <Header onMenu={() => setMenu(!menu)} />

          {menu && (
            <View style={styles.menu}>
              {['Início', 'Investir', 'Extrato', 'Dicas', 'Perfil', 'Sair'].map((item) => (
                <Header.MenuItem
                  key={item}
                  title={item}
                  onPress={() => abrirTela(item)}
                />
              ))}
            </View>
          )}

          <View style={styles.conteudo}>
            {tela === 'Investir' ? (
              <InvestScreen
                usuario={usuario}
                onVoltar={() => abrirTela('Início')}
              />
            ) : tela === 'Transacao' ? (
              <TransacaoScreen
                usuario={usuario}
                tipo={tipoTransacao}
                onVoltar={() => abrirTela('Início')}
              />
            ) : tela === 'Extrato' ? (
              <HomeScreen
                usuario={usuario}
                somenteExtrato
                onNavigate={abrirTela}
              />
            ) : tela === 'Dicas' ? (
              <TipsScreen
                onVoltar={() => abrirTela('Início')}
              />
            ) : tela === 'Anotacoes' ? (
              <AnotacoesScreen
                onVoltar={() => abrirTela('Perfil')}
              />
            ) : tela === 'Perfil' ? (
              <ProfileScreen
                usuario={usuario}
                onAtualizarUsuario={(novoUsuario) => setUsuario(novoUsuario)}
                onAbrirAnotacoes={() => abrirTela('Anotacoes')}
                onSair={sair}
                onVoltar={() => abrirTela('Início')}
              />
            ) : (
              <HomeScreen
                usuario={usuario}
                onNavigate={abrirTela}
              />
            )}
          </View>

          <BottomNav
            active={tela}
            onChange={abrirTela}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    backgroundColor: '#11171B',
    alignItems: 'center',
    justifyContent: 'center'
  },
  textoCarregando: {
    color: '#E8ECEE',
    marginTop: 14,
    fontSize: 12
  },
  container: {
    flex: 1,
    backgroundColor: '#11171B'
  },
  conteudo: {
    flex: 1
  },
  menu: {
    position: 'absolute',
    top: 58,
    right: 12,
    zIndex: 20,
    width: 165,
    backgroundColor: '#202A30',
    borderRadius: 7,
    paddingHorizontal: 10,
    elevation: 8
  }
});

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}