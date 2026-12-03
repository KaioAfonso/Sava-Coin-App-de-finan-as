import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ onMenu }) {
  return (
    <View style={styles.header}>
      <Image
        source={require('../assets/logo.jpeg')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.nome}>
        SAVE COIN
      </Text>

      <TouchableOpacity
        onPress={onMenu}
        style={styles.botaoMenu}
      >
        <Ionicons name="menu" size={26} color="#DCE3E5" />
      </TouchableOpacity>
    </View>
  );
}

const iconesMenu = {
  Início: 'home',
  Investir: 'trending-up',
  Extrato: 'receipt-outline',
  Dicas: 'bulb-outline',
  Perfil: 'person-circle-outline',
  Sair: 'log-out-outline'
};

Header.MenuItem = function ({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.itemMenu}
    >
      <Ionicons
        name={iconesMenu[title] || 'ellipse-outline'}
        size={18}
        color="#B8C7D4"
      />
      <Text style={styles.textoMenu}>
        {title.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 55,
    backgroundColor: '#192126',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#273238'
  },

  logo: {
    width: 31,
    height: 31,
    borderRadius: 6
  },

  nome: {
    flex: 1,
    color: '#E8ECEE',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1
  },

  botaoMenu: {
    width: 32,
    alignItems: 'flex-end'
  },

  itemMenu: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#303B41',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },

  textoMenu: {
    color: '#E8ECEE',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.6
  }
});