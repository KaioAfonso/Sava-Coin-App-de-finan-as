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
  adicionarInvestimento,
  adicionarTransacao
} from '../database/db';

const ativos = [
  { sigla: 'USD', nome: 'Dólar Americano', cotacao: 'R$ 5,75', taxa: 0.06, textoTaxa: '+6%' },
  { sigla: 'EUR', nome: 'Euro', cotacao: 'R$ 6,15', taxa: 0.08, textoTaxa: '+8%' },
  { sigla: 'ARS', nome: 'Peso Argentino', cotacao: 'R$ 0,005', taxa: -0.20, textoTaxa: '-20%' },
  { sigla: 'BTC', nome: 'Bitcoin', cotacao: 'R$ 415.000', taxa: 0.25, textoTaxa: '+25%' },
  { sigla: 'ETH', nome: 'Ethereum', cotacao: 'R$ 12.200', taxa: -0.12, textoTaxa: '-12%' },
  { sigla: 'DOGE', nome: 'Dogecoin', cotacao: 'R$ 0,40', taxa: -0.15, textoTaxa: '-15%' }
];

export default function InvestScreen({ usuario, onVoltar }) {
  const [ativoSelecionado, setAtivoSelecionado] = useState(ativos[0]);
  const [valor, setValor] = useState('');
  const [saldoAtual, setSaldoAtual] = useState(0);
  const [idConta, setIdConta] = useState(null);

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

  const valorNumerico = parseFloat(valor.replace(',', '.')) || 0;
  const variacao = valorNumerico * ativoSelecionado.taxa;
  const novoSaldo = saldoAtual + variacao;

  async function simular() {
    if (valorNumerico <= 0) {
      Alert.alert('Atenção', 'Digite um valor válido para simular.');
      return;
    }

    if (valorNumerico > saldoAtual) {
      Alert.alert('Saldo insuficiente', 'Você não possui saldo suficiente para simular esse valor.');
      return;
    }

    try {
      await adicionarInvestimento({
        idConta,
        ativo: ativoSelecionado.sigla,
        valor: valorNumerico
      });

      const positivo = ativoSelecionado.taxa >= 0;
      const valorResultado = Math.abs(variacao).toFixed(2);

      await adicionarTransacao({
        idConta,
        tipo: positivo ? 'recebimento' : 'gasto',
        envolvido: `${positivo ? 'LUCRO' : 'QUEDA'} ${ativoSelecionado.sigla} (${ativoSelecionado.textoTaxa})`,
        descricao: `Simulação sobre R$ ${valorNumerico.toFixed(2)}`,
        valor: Number(valorResultado)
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
        <Text style={styles.tituloTela}>INVESTIMENTOS</Text>
      </View>

      <View style={styles.simuladorBox}>
        <Text style={styles.rotulo}>
          SIMULADOR (SALDO: {saldoAtual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })})
        </Text>

        <Text style={styles.ativoEscolhido}>
          Ativo selecionado: {ativoSelecionado.sigla} ({ativoSelecionado.textoTaxa})
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Valor para simular (Ex: 100,00)"
          placeholderTextColor="#6E7D84"
          keyboardType="numeric"
          value={valor}
          onChangeText={setValor}
        />

        {valorNumerico > 0 && (
          <Text style={styles.previa}>
            Resultado: {variacao >= 0 ? '+' : '-'} R$ {Math.abs(variacao).toFixed(2)} | Novo saldo: R$ {novoSaldo.toFixed(2)}
          </Text>
        )}

        <TouchableOpacity style={styles.btnSimular} onPress={simular}>
          <Text style={styles.textoBtnSimular}>APLICAR RESULTADO NO SALDO</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.titulo}>TOQUE EM UM ATIVO PARA SELECIONAR</Text>

      {ativos.map((item) => {
        const positivo = item.taxa >= 0;
        const selecionado = item.sigla === ativoSelecionado.sigla;
        return (
          <TouchableOpacity
            key={item.sigla}
            style={[styles.card, selecionado && styles.cardSelecionado]}
            onPress={() => setAtivoSelecionado(item)}
          >
            <View>
              <Text style={styles.sigla}>
                1 {item.sigla} ({item.nome})
              </Text>
              <Text style={styles.valor}>
                {item.cotacao} • Simulação: {item.textoTaxa}
              </Text>
            </View>

            <Text style={{ color: positivo ? '#55B965' : '#F04444', fontSize: 24 }}>
              {positivo ? '↗' : '↘'}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, paddingBottom: 30 },
  topo: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 12 },
  btnVoltar: { backgroundColor: '#1D272D', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 5 },
  textoVoltar: { color: '#DCE3E5', fontSize: 12, fontWeight: 'bold' },
  tituloTela: { color: '#E6ECEE', fontSize: 14, fontWeight: 'bold' },
  simuladorBox: {
    backgroundColor: '#1D272D',
    padding: 15,
    borderRadius: 7,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#55B965'
  },
  rotulo: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold' },
  ativoEscolhido: { color: '#E6ECEE', fontSize: 13, fontWeight: 'bold', marginTop: 8, marginBottom: 10 },
  input: {
    backgroundColor: '#11171B',
    color: '#E6ECEE',
    borderRadius: 6,
    padding: 12,
    fontSize: 13
  },
  previa: { color: '#E9C52D', fontSize: 11, fontWeight: 'bold', marginTop: 10 },
  btnSimular: {
    backgroundColor: '#55B965',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12
  },
  textoBtnSimular: { color: '#11171B', fontSize: 11, fontWeight: 'bold' },
  titulo: { color: '#E1E7E9', fontSize: 11, fontWeight: 'bold', marginBottom: 9 },
  card: {
    backgroundColor: '#1D272D',
    borderRadius: 5,
    padding: 13,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  cardSelecionado: {
    borderWidth: 1,
    borderColor: '#55B965'
  },
  sigla: { color: '#DDE4E6', fontSize: 12, fontWeight: 'bold' },
  valor: { color: '#89999F', fontSize: 10, marginTop: 4 }
});