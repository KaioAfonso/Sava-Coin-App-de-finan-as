import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import { buscarContaUsuario } from '../database/db';

export default function ProfileScreen({
  usuario,
  onAtualizarUsuario,
  onAbrirAnotacoes,
  onSair,
  onVoltar
}) {
  const [nome, setNome] = useState(usuario?.nome || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [saldoAtual, setSaldoAtual] = useState(0);
  const [editando, setEditando] = useState(false);

  useEffect(() => {
    async function carregarSaldo() {
      if (!usuario) return;
      try {
        const conta = await buscarContaUsuario(usuario.id);
        if (conta) {
          setSaldoAtual(Number(conta.qt_saldo));
        }
      } catch (error) {
        console.error(error);
      }
    }
    carregarSaldo();
  }, [usuario]);

  function salvarAlteracoes() {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Atenção', 'Preencha nome e e-mail.');
      return;
    }

    if (onAtualizarUsuario) {
      onAtualizarUsuario({
        ...usuario,
        nome: nome.trim(),
        email: email.trim()
      });
    }

    setEditando(false);
    Alert.alert('Sucesso', 'Dados do perfil atualizados!');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topo}>
        <TouchableOpacity onPress={onVoltar} style={styles.btnVoltar}>
          <Ionicons name="arrow-back" size={20} color="#DCE3E5" />
        </TouchableOpacity>
        <Text style={styles.titulo}>MEU PERFIL</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.avatarBox}>
        <View style={styles.circuloAvatar}>
          <Ionicons name="person" size={38} color="#181A20" />
        </View>
        <Text style={styles.nomeDestaque}>{nome.toUpperCase()}</Text>
        <Text style={styles.emailSub}>{email}</Text>
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.rotulo}>CONTA SAVE COIN • SIMULADOR</Text>
        <Text style={styles.valorConta}>
          Saldo em conta: {saldoAtual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.cardOpcao}
        onPress={() => setEditando(!editando)}
      >
        <MaterialCommunityIcons name="pencil" size={20} color="#B8C7D4" />
        <View style={{ flex: 1 }}>
          <Text style={styles.tituloOpcao}>EDITAR DADOS</Text>
          <Text style={styles.subOpcao}>NOME E E-MAIL DE EXIBIÇÃO</Text>
        </View>
        <Ionicons name={editando ? 'chevron-up' : 'chevron-down'} size={18} color="#9EADB3" />
      </TouchableOpacity>

      {editando && (
        <View style={styles.boxEdicao}>
          <Text style={styles.label}>NOME COMPLETO</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
            placeholderTextColor="#6E7D84"
          />

          <Text style={styles.label}>E-MAIL</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="Seu e-mail"
            placeholderTextColor="#6E7D84"
          />

          <TouchableOpacity style={styles.btnSalvar} onPress={salvarAlteracoes}>
            <Text style={styles.textoBtnSalvar}>SALVAR ALTERAÇÕES</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={styles.cardOpcao}
        onPress={onAbrirAnotacoes}
      >
        <MaterialCommunityIcons name="bullseye-arrow" size={20} color="#B8C7D4" />
        <View style={{ flex: 1 }}>
          <Text style={styles.tituloOpcao}>METAS DE ECONOMIA</Text>
          <Text style={styles.subOpcao}>ACOMPANHE SEUS OBJETIVOS E ANOTAÇÕES</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#9EADB3" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cardOpcao}
        onPress={() =>
          Alert.alert(
            'Privacidade e Segurança',
            'A Save Coin é um simulador de gestão financeira pessoal. Nenhuma operação envolve dinheiro real e todos os dados ficam salvos localmente no aparelho.'
          )
        }
      >
        <MaterialCommunityIcons name="shield-check" size={20} color="#B8C7D4" />
        <View style={{ flex: 1 }}>
          <Text style={styles.tituloOpcao}>PRIVACIDADE E SEGURANÇA</Text>
          <Text style={styles.subOpcao}>TERMOS E INFORMAÇÕES</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnSair} onPress={onSair}>
        <Text style={styles.textoBtnSair}>SAIR DA CONTA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, paddingBottom: 30 },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  btnVoltar: { padding: 6 },
  titulo: { color: '#E6ECEE', fontSize: 14, fontWeight: 'bold', letterSpacing: 1 },
  avatarBox: { alignItems: 'center', marginVertical: 15 },
  circuloAvatar: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#A6B8C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  nomeDestaque: { color: '#E6ECEE', fontSize: 14, fontWeight: 'bold', letterSpacing: 0.8 },
  emailSub: { color: '#819097', fontSize: 11, marginTop: 3 },
  cardInfo: {
    backgroundColor: '#1D272D',
    padding: 14,
    borderRadius: 7,
    marginBottom: 14,
    borderLeftWidth: 3,
    borderLeftColor: '#E9C52D'
  },
  rotulo: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold' },
  valorConta: { color: '#E6ECEE', fontSize: 13, fontWeight: 'bold', marginTop: 5 },
  cardOpcao: {
    backgroundColor: '#1D272D',
    borderRadius: 6,
    padding: 15,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14
  },
  tituloOpcao: { color: '#E6ECEE', fontSize: 12, fontWeight: 'bold' },
  subOpcao: { color: '#819097', fontSize: 9, marginTop: 3 },
  boxEdicao: {
    backgroundColor: '#182026',
    padding: 14,
    borderRadius: 6,
    marginBottom: 12
  },
  label: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold', marginBottom: 5, marginTop: 8 },
  input: {
    backgroundColor: '#11171B',
    color: '#E6ECEE',
    borderRadius: 6,
    padding: 11,
    fontSize: 13
  },
  btnSalvar: {
    backgroundColor: '#55B965',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 14
  },
  textoBtnSalvar: { color: '#11171B', fontSize: 11, fontWeight: 'bold' },
  btnSair: {
    marginTop: 22,
    backgroundColor: '#3A181B',
    borderWidth: 1,
    borderColor: '#F04444',
    paddingVertical: 13,
    borderRadius: 6,
    alignItems: 'center'
  },
  textoBtnSair: { color: '#F04444', fontSize: 12, fontWeight: 'bold' }
});