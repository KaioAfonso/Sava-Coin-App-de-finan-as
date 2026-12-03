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

import {
  buscarContaUsuario,
  adicionarTransacao
} from '../database/db';

export default function TransacaoScreen({ usuario, tipo = 'gasto', onVoltar }) {
  const [valor, setValor] = useState('');
  const [envolvido, setEnvolvido] = useState('');
  const [descricao, setDescricao] = useState('');
  const [saldoAtual, setSaldoAtual] = useState(0);
  const [idConta, setIdConta] = useState(null);

  const ehGasto = tipo === 'gasto';

  useEffect(() => {
    async function carregarConta() {
      if (!usuario) return;
      const conta = await buscarContaUsuario(usuario.id);
      if (conta) {
        setIdConta(conta.cd_conta);
        setSaldoAtual(Number(conta.qt_saldo));
      }
    }
    carregarConta();
  }, [usuario]);

  async function salvar() {
    const valorLimpo = parseFloat(valor.replace(',', '.'));

    if (!valorLimpo || valorLimpo <= 0) {
      Alert.alert('Atenção', 'Digite um valor maior que zero.');
      return;
    }

    if (!envolvido.trim()) {
      Alert.alert('Atenção', ehGasto ? 'Informe o destinatário ou local.' : 'Informe quem enviou.');
      return;
    }

    if (ehGasto && valorLimpo > saldoAtual) {
      Alert.alert('Saldo insuficiente', 'Você não possui saldo suficiente para este gasto.');
      return;
    }

    try {
      await adicionarTransacao({
        idConta,
        tipo,
        envolvido: envolvido.trim(),
        descricao: descricao.trim(),
        valor: valorLimpo
      });

      onVoltar();
    } catch (error) {
      Alert.alert('Erro', error.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topo}>
        <TouchableOpacity onPress={onVoltar} style={styles.btnVoltar}>
          <Text style={styles.textoVoltar}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>
          {ehGasto ? 'REGISTRAR GASTO' : 'REGISTRAR GANHO'}
        </Text>
      </View>

      <View style={styles.cardSaldo}>
        <Text style={styles.rotulo}>SALDO ATUAL</Text>
        <Text style={styles.valorSaldo}>
          {saldoAtual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </Text>
      </View>

      <Text style={styles.label}>VALOR (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 150,50"
        placeholderTextColor="#6E7D84"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={styles.label}>
        {ehGasto ? 'DESTINATÁRIO / LOCAL' : 'REMETENTE (QUEM PAGOU)'}
      </Text>
      <TextInput
        style={styles.input}
        placeholder={ehGasto ? 'Ex: Supermercado' : 'Ex: Salário, Pix'}
        placeholderTextColor="#6E7D84"
        value={envolvido}
        onChangeText={setEnvolvido}
      />

      <Text style={styles.label}>DESCRIÇÃO (OPCIONAL)</Text>
      <TextInput
        style={[styles.input, { height: 75, textAlignVertical: 'top' }]}
        placeholder="Detalhes da movimentação..."
        placeholderTextColor="#6E7D84"
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity
        style={[styles.btnSalvar, { backgroundColor: ehGasto ? '#F04444' : '#55B965' }]}
        onPress={salvar}
      >
        <Text style={styles.textoBtnSalvar}>
          {ehGasto ? 'CONFIRMAR TRANSFERÊNCIA' : 'CONFIRMAR RECEBIMENTO'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, paddingBottom: 30 },
  topo: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 12 },
  btnVoltar: { backgroundColor: '#1D272D', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 5 },
  textoVoltar: { color: '#DCE3E5', fontSize: 12, fontWeight: 'bold' },
  titulo: { color: '#E6ECEE', fontSize: 14, fontWeight: 'bold' },
  cardSaldo: { backgroundColor: '#1D272D', padding: 15, borderRadius: 7, marginBottom: 15 },
  rotulo: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold' },
  valorSaldo: { color: '#E6ECEE', fontSize: 22, fontWeight: 'bold', marginTop: 6 },
  label: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold', marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: '#1D272D',
    color: '#E6ECEE',
    borderRadius: 6,
    padding: 13,
    fontSize: 13
  },
  btnSalvar: {
    marginTop: 22,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center'
  },
  textoBtnSalvar: { color: '#11171B', fontSize: 12, fontWeight: 'bold' }
});