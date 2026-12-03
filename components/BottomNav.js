import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const itens = [
  { nome: 'Início', familia: 'ion', icone: 'home' },
  { nome: 'Investir', familia: 'mci', icone: 'trending-up' },
  { nome: 'Perfil', familia: 'ion', icone: 'person-outline' },
  { nome: 'Sair', familia: 'mci', icone: 'door-open' }
];

export default function BottomNav({ active, onChange }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.barra,
        {
          height: 59 + insets.bottom,
          paddingBottom: insets.bottom
        }
      ]}
    >
      {itens.map(item => {
        const ativo = active === item.nome;
        const cor = ativo ? '#55B965' : '#B5C0C5';

        return (
          <TouchableOpacity
            key={item.nome}
            style={styles.item}
            onPress={() => onChange(item.nome)}
          >
            {item.familia === 'ion' ? (
              <Ionicons name={item.icone} size={22} color={cor} />
            ) : (
              <MaterialCommunityIcons name={item.icone} size={24} color={cor} />
            )}

            <Text
              style={[
                styles.legenda,
                ativo && styles.ativo
              ]}
            >
              {item.nome}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    backgroundColor: '#1B242A',
    borderTopWidth: 1,
    borderTopColor: '#2A353B',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },

  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  legenda: {
    color: '#AAB5BA',
    fontSize: 9,
    marginTop: 2
  },

  ativo: {
    color: '#55B965',
    fontWeight: 'bold'
  }
});