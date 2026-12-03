import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import {
  buscarContaUsuario,
  listarTransacoes,
  excluirTransacao
} from '../database/db';

export default function HomeScreen({
  usuario,
  onNavigate,
  somenteExtrato = false
}) {
  const [mostrarSaldo, setMostrarSaldo] = useState(true);
  const [saldoAtual, setSaldoAtual] = useState(0);
  const [movimentos, setMovimentos] = useState([]);

  async function carregarDados() {
    if (!usuario) return;
    try {
      const conta = await buscarContaUsuario(usuario.id);
      if (conta) {
        setSaldoAtual(Number(conta.qt_saldo));
        const lista = await listarTransacoes(conta.cd_conta, somenteExtrato ? 50 : 5);
        setMovimentos(lista);
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    carregarDados();
  }, [usuario, somenteExtrato]);

  function confirmarExclusao(idTransacao) {
    Alert.alert(
      'Excluir movimentação',
      'Deseja excluir este lançamento? O valor será estornado do saldo.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await excluirTransacao(idTransacao);
            carregarDados();
          }
        }
      ]
    );
  }

  function formatarDinheiro(valor) {
    return Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!somenteExtrato && (
        <>
          <View style={styles.cotacoes}>
            <TouchableOpacity style={styles.cotacao} onPress={() => onNavigate('Investir')}>
              <Text style={styles.rotulo}>1 USD: R$ 5,75 (+6%)</Text>
              <MaterialCommunityIcons name="trending-up" size={24} color="#55B965" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.cotacao} onPress={() => onNavigate('Investir')}>
              <Text style={styles.rotulo}>1 ETH: -12%</Text>
              <MaterialCommunityIcons name="trending-down" size={24} color="#F04444" />
            </TouchableOpacity>
          </View>

          <View style={styles.saldo}>
            <View style={styles.linhaSaldo}>
              <Text style={styles.rotulo}>SALDO DISPONÍVEL</Text>
              <TouchableOpacity onPress={() => setMostrarSaldo(!mostrarSaldo)}>
                <Ionicons
                  name={mostrarSaldo ? 'eye-outline' : 'eye-off-outline'}
                  size={22}
                  color="#9EADB3"
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.valorSaldo}>
              {mostrarSaldo ? formatarDinheiro(saldoAtual) : 'R$ ••••••••'}
            </Text>

            <Text style={styles.descricaoSaldo}>
              Olá, {usuario?.nome}! Seu dinheiro, sob seu controle.
            </Text>
          </View>

          <View style={styles.acoes}>
            <TouchableOpacity style={styles.acao} onPress={() => onNavigate('Transacao', 'gasto')}>
              <Ionicons name="caret-down" size={20} color="#F04444" />
              <Text style={styles.textoAcao}>TRANSFERIR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.acao} onPress={() => onNavigate('Transacao', 'recebimento')}>
              <Ionicons name="caret-up" size={20} color="#55B965" />
              <Text style={styles.textoAcao}>RECEBER</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.acao} onPress={() => onNavigate('Extrato')}>
              <MaterialCommunityIcons name="receipt" size={20} color="#E9C52D" />
              <Text style={styles.textoAcao}>EXTRATO</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.acao} onPress={() => onNavigate('Investir')}>
              <MaterialCommunityIcons name="chart-bar" size={20} color="#26A69A" />
              <Text style={styles.textoAcao}>INVESTIR</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <Text style={styles.tituloSecao}>
        {somenteExtrato ? 'EXTRATO COMPLETO (TOQUE PARA DETALHES)' : 'ÚLTIMAS MOVIMENTAÇÕES'}
      </Text>

      {movimentos.length === 0 ? (
        <View style={styles.vazio}>
          <Text style={styles.textoVazio}>
            Nenhuma movimentação ainda. Use TRANSFERIR ou RECEBER acima!
          </Text>
        </View>
      ) : (
        movimentos.map((m) => {
          const ehEntrada = m.ds_tipo === 'recebimento';
          return (
            <TouchableOpacity
              key={m.cd_transacao}
              style={styles.movimento}
              onPress={() =>
                Alert.alert(
                  m.nm_envolvido || 'Movimentação',
                  `Valor: ${ehEntrada ? '+' : '-'} ${formatarDinheiro(m.vl_transacao)}\nData: ${m.dt_transacao}\nDescrição: ${m.ds_descricao || 'Sem descrição'}`
                )
              }
            >
              <Ionicons
                name={ehEntrada ? 'caret-up' : 'caret-down'}
                size={20}
                color={ehEntrada ? '#55B965' : '#F04444'}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.nomeMovimento}>
                  {(m.nm_envolvido || 'MOVIMENTAÇÃO').toUpperCase()}
                </Text>
                <Text style={styles.data}>{m.dt_transacao}</Text>
              </View>

              <Text
                style={{
                  color: ehEntrada ? '#55B965' : '#E7ECEE',
                  fontSize: 12,
                  fontWeight: 'bold',
                  marginRight: 8
                }}
              >
                {ehEntrada ? '+' : '-'} {formatarDinheiro(m.vl_transacao)}
              </Text>

              <TouchableOpacity onPress={() => confirmarExclusao(m.cd_transacao)}>
                <MaterialCommunityIcons name="trash-can-outline" size={18} color="#819097" />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 13, paddingBottom: 25 },
  cotacoes: { flexDirection: 'row', gap: 8, marginBottom: 9 },
  cotacao: {
    flex: 1,
    backgroundColor: '#1D272D',
    borderRadius: 5,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  saldo: { backgroundColor: '#1D272D', padding: 17, borderRadius: 7, marginBottom: 12 },
  linhaSaldo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rotulo: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold' },
  valorSaldo: { color: '#E6ECEE', fontSize: 25, fontWeight: 'bold', marginTop: 13 },
  descricaoSaldo: { color: '#819097', fontSize: 10, marginTop: 9 },
  acoes: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 7 },
  acao: {
    width: '48.5%',
    backgroundColor: '#1D272D',
    minHeight: 48,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  textoAcao: { color: '#DCE3E5', fontSize: 10, fontWeight: 'bold' },
  tituloSecao: { color: '#DCE3E5', fontSize: 11, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  vazio: { backgroundColor: '#1D272D', borderRadius: 5, padding: 20, alignItems: 'center' },
  textoVazio: { color: '#819097', fontSize: 11, textAlign: 'center' },
  movimento: {
    backgroundColor: '#1D272D',
    borderRadius: 5,
    padding: 12,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  nomeMovimento: { color: '#E5EAEC', fontSize: 11, fontWeight: 'bold' },
  data: { color: '#7E8D94', fontSize: 9, marginTop: 3 }
});