import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const dicas = [
  {
    titulo: 'REGISTRE CADA CENTAVO DIARIAMENTE',
    familia: 'mci',
    icone: 'coins',
    texto: 'Pequenos gastos invisíveis (como cafés, lanches ou assinaturas esquecidas) corroem o orçamento no fim do mês. Anotar todas as entradas e saídas ajuda a enxergar para onde o dinheiro realmente está indo.'
  },
  {
    titulo: 'MONTE SUA RESERVA DE EMERGÊNCIA',
    familia: 'mci',
    icone: 'lifebuoy',
    texto: 'Antes de buscar rendimentos maiores em ativos variáveis, guarde o equivalente a 3 a 6 meses do seu custo de vida em uma reserva segura para cobrir imprevistos.'
  },
  {
    titulo: 'DEFINA METAS CLARAS E COM PRAZO',
    familia: 'mci',
    icone: 'bullseye-arrow',
    texto: 'Guardar dinheiro fica muito mais fácil quando há um motivo específico — como quitar uma dívida, fazer uma viagem ou comprar um equipamento. Estabeleça o valor e acompanhe sua evolução.'
  },
  {
    titulo: 'EVITE COMPRAS POR IMPULSO (24 HORAS)',
    familia: 'mci',
    icone: 'hand-coin-outline',
    texto: 'Antes de fazer qualquer compra não planejada, espere 24 horas. Esse intervalo ajuda a diferenciar uma necessidade real de uma vontade passageira.'
  },
  {
    titulo: 'APLIQUE A REGRA 50-30-20',
    familia: 'ion',
    icone: 'pie-chart-outline',
    texto: 'Divida sua renda em 50% para gastos essenciais, 30% para desejos pessoais e 20% para metas e investimentos.'
  }
];

export default function TipsScreen({ onVoltar }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topo}>
        {onVoltar ? (
          <TouchableOpacity onPress={onVoltar} style={styles.btnVoltar}>
            <Ionicons name="arrow-back" size={20} color="#DCE3E5" />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 32 }} />
        )}
        <Text style={styles.titulo}>DICAS FINANCEIRAS</Text>
        <View style={{ width: 32 }} />
      </View>

      <Text style={styles.subtitulo}>
        Pequenos hábitos diários trazem mais controle para o seu saldo.
      </Text>

      {dicas.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitulo}>{item.titulo}</Text>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.iconeBox}>
              {item.familia === 'mci' ? (
                <MaterialCommunityIcons name={item.icone} size={34} color="#B8C7D4" />
              ) : (
                <Ionicons name={item.icone} size={34} color="#B8C7D4" />
              )}
            </View>

            <Text style={styles.descricao}>{item.texto}</Text>
          </View>
        </View>
      ))}

      <View style={styles.dicaDia}>
        <Text style={styles.diaTitulo}>DICA DO DIA</Text>
        <Text style={styles.diaTexto}>
          Pague-se primeiro: assim que receber um ganho, separe imediatamente uma parte para os seus objetivos.
        </Text>
      </View>

      <Text style={styles.aviso}>
        Conteúdo educativo • Simulador Save Coin
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, paddingBottom: 30 },
  topo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  btnVoltar: { padding: 6 },
  titulo: { color: '#E8ECEE', fontSize: 13, fontWeight: 'bold', letterSpacing: 1 },
  subtitulo: { color: '#7E8D94', fontSize: 10, textAlign: 'center', marginBottom: 16 },
  card: {
    backgroundColor: '#1D272D',
    borderRadius: 7,
    overflow: 'hidden',
    marginBottom: 12
  },
  cardHeader: {
    backgroundColor: '#232F36',
    paddingVertical: 7,
    paddingHorizontal: 12,
    alignItems: 'center'
  },
  cardTitulo: { color: '#DCE3E5', fontSize: 10, fontWeight: 'bold', letterSpacing: 0.6 },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 14
  },
  iconeBox: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center'
  },
  descricao: { flex: 1, color: '#9EADB3', fontSize: 11, lineHeight: 16 },
  dicaDia: {
    backgroundColor: '#202A30',
    padding: 14,
    borderRadius: 6,
    marginTop: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#E9C52D'
  },
  diaTitulo: { color: '#E9C52D', fontSize: 10, fontWeight: 'bold', marginBottom: 5 },
  diaTexto: { color: '#DDE4E6', fontSize: 11, lineHeight: 16 },
  aviso: { color: '#718087', fontSize: 9, textAlign: 'center', marginTop: 18 }
});