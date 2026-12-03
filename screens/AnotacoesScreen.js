import React, { useState } from 'react';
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

export default function AnotacoesScreen({ onVoltar }) {
  const [titulo, setTitulo] = useState('');
  const [valorMeta, setValorMeta] = useState('');
  const [nota, setNota] = useState('');
  const [anotacoes, setAnotacoes] = useState([]);

  function adicionarAnotacao() {
    if (!titulo.trim() || !nota.trim()) {
      Alert.alert('Atenção', 'Preencha o título e a anotação.');
      return;
    }

    const nova = {
      id: Date.now(),
      titulo: titulo.trim(),
      valor: valorMeta.trim() ? `Meta: R$ ${valorMeta.trim()}` : 'Lembrete financeiro',
      nota: nota.trim()
    };

    setAnotacoes([nova, ...anotacoes]);
    setTitulo('');
    setValorMeta('');
    setNota('');
  }

  function removerAnotacao(id) {
    setAnotacoes(anotacoes.filter((item) => item.id !== id));
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topo}>
        <TouchableOpacity onPress={onVoltar} style={styles.btnVoltar}>
          <Ionicons name="arrow-back" size={20} color="#DCE3E5" />
        </TouchableOpacity>
        <Text style={styles.titulo}>METAS E ANOTAÇÕES</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.formBox}>
        <Text style={styles.rotulo}>NOVA META OU LEMBRETE</Text>

        <TextInput
          style={styles.input}
          placeholder="Título (Ex: Viagem, Notebook, Economia)"
          placeholderTextColor="#6E7D84"
          value={titulo}
          onChangeText={setTitulo}
        />

        <TextInput
          style={styles.input}
          placeholder="Valor objetivo opcional (Ex: 500,00)"
          placeholderTextColor="#6E7D84"
          keyboardType="numeric"
          value={valorMeta}
          onChangeText={setValorMeta}
        />

        <TextInput
          style={[styles.input, { height: 70, textAlignVertical: 'top' }]}
          placeholder="Escreva seu plano ou lembrete..."
          placeholderTextColor="#6E7D84"
          multiline
          value={nota}
          onChangeText={setNota}
        />

        <TouchableOpacity style={styles.btnSalvar} onPress={adicionarAnotacao}>
          <Text style={styles.textoBtnSalvar}>SALVAR ANOTAÇÃO</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.secaoTitulo}>MINHAS ANOTAÇÕES ({anotacoes.length})</Text>

      {anotacoes.length === 0 ? (
        <View style={styles.vazio}>
          <Text style={styles.textoVazio}>
            Nenhuma anotação criada ainda. Adicione sua primeira meta acima!
          </Text>
        </View>
      ) : (
        anotacoes.map((item) => (
          <View key={item.id} style={styles.cardNota}>
            <View style={styles.cardNotaTopo}>
              <MaterialCommunityIcons name="bullseye-arrow" size={18} color="#55B965" />
              <Text style={styles.notaTitulo}>{item.titulo.toUpperCase()}</Text>
              <TouchableOpacity onPress={() => removerAnotacao(item.id)}>
                <MaterialCommunityIcons name="trash-can-outline" size={18} color="#819097" />
              </TouchableOpacity>
            </View>

            <Text style={styles.notaValor}>{item.valor}</Text>
            <Text style={styles.notaTexto}>{item.nota}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, paddingBottom: 30 },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  btnVoltar: { padding: 6 },
  titulo: { color: '#E8ECEE', fontSize: 13, fontWeight: 'bold', letterSpacing: 1 },
  formBox: {
    backgroundColor: '#1D272D',
    padding: 15,
    borderRadius: 7,
    marginBottom: 18,
    borderLeftWidth: 3,
    borderLeftColor: '#E9C52D'
  },
  rotulo: { color: '#9EADB3', fontSize: 10, fontWeight: 'bold', marginBottom: 10 },
  input: {
    backgroundColor: '#11171B',
    color: '#E6ECEE',
    borderRadius: 6,
    padding: 11,
    fontSize: 12,
    marginBottom: 9
  },
  btnSalvar: {
    backgroundColor: '#55B965',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 4
  },
  textoBtnSalvar: { color: '#11171B', fontSize: 11, fontWeight: 'bold' },
  secaoTitulo: { color: '#DCE3E5', fontSize: 11, fontWeight: 'bold', marginBottom: 10 },
  vazio: { backgroundColor: '#1D272D', borderRadius: 6, padding: 20, alignItems: 'center' },
  textoVazio: { color: '#819097', fontSize: 11, textAlign: 'center' },
  cardNota: {
    backgroundColor: '#1D272D',
    borderRadius: 6,
    padding: 14,
    marginBottom: 9
  },
  cardNotaTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6
  },
  notaTitulo: { flex: 1, color: '#E6ECEE', fontSize: 12, fontWeight: 'bold' },
  notaValor: { color: '#E9C52D', fontSize: 10, fontWeight: 'bold', marginBottom: 6 },
  notaTexto: { color: '#9EADB3', fontSize: 11, lineHeight: 16 }
});