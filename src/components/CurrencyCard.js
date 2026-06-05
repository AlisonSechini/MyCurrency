import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import Sparkline from './Sparkline';

export function formatPrice(value, code) {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return 'R$ 0.00';

  if (code === 'JPY') {
    return `R$ ${numValue.toFixed(5)}`;
  }

  if (numValue >= 1000) {
    return `R$ ${Math.round(numValue).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  }

  return `R$ ${numValue.toFixed(2)}`;
}

const currencyMeta = {
  BTC: { name: 'Bitcoin', color: '#FF9900', type: 'crypto', icon: 'bitcoin', provider: 'FA5' },
  ETH: { name: 'Ethereum', color: '#627EEA', type: 'crypto', icon: 'ethereum', provider: 'MCI' },
  SOL: { name: 'Solana', color: '#14F195', type: 'crypto', icon: 'cube-outline', provider: 'MCI' },
  XRP: { name: 'XRP', color: '#23292F', type: 'crypto', icon: 'chevron-triple-up', provider: 'MCI' },
  BNB: { name: 'Binance Coin', color: '#F3BA2F', type: 'crypto', icon: 'coins', provider: 'FA5' },
  LTC: { name: 'Litecoin', color: '#BFBBBB', type: 'crypto', icon: 'coins', provider: 'FA5' },
  
  USD: { name: 'Dólar Americano', countryCode: 'us', type: 'fiat' },
  EUR: { name: 'Euro', countryCode: 'eu', type: 'fiat' },
  GBP: { name: 'Libra Esterlina', countryCode: 'gb', type: 'fiat' },
  JPY: { name: 'Iene Japonês', countryCode: 'jp', type: 'fiat' },
  CAD: { name: 'Dólar Canadense', countryCode: 'ca', type: 'fiat' },
  AUD: { name: 'Dólar Australiano', countryCode: 'au', type: 'fiat' },
};

export default function CurrencyCard({ item, code, onPress }) {
  const meta = currencyMeta[code] || { name: code, color: '#333', type: 'fiat', countryCode: 'us' };
  const isPositive = parseFloat(item.pctChange) >= 0;
  const changeColor = isPositive ? '#4AFF4A' : '#FF4A4A';
  const changeSign = isPositive ? '+' : '';

  const renderIcon = () => {
    if (meta.type === 'fiat') {
      const flagUrl = `https://flagcdn.com/w160/${meta.countryCode}.png`;
      return (
        <View style={styles.iconCircleFiat}>
          <Image source={{ uri: flagUrl }} style={styles.flagImage} />
        </View>
      );
    }

    return (
      <View style={[styles.iconCircleCrypto, { backgroundColor: meta.color }]}>
        {meta.provider === 'FA5' ? (
          <FontAwesome5 name={meta.icon} size={15} color="#FFF" />
        ) : (
          <MaterialCommunityIcons name={meta.icon} size={16} color="#FFF" />
        )}
      </View>
    );
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        {renderIcon()}
        <Text style={styles.codeText}>{code}</Text>
      </View>

      <Text style={styles.nameText} numberOfLines={1}>
        {meta.name}
      </Text>

      <View style={styles.priceContainer}>
        <Text style={styles.priceText} numberOfLines={1} adjustsFontSizeToFit>
          {formatPrice(item.bid, code)}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={[styles.changeText, { color: changeColor }]}>
          {changeSign}{parseFloat(item.pctChange).toFixed(2)}%
        </Text>
        <Sparkline pctChange={item.pctChange} width={70} height={22} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E2431',
    borderRadius: 18,
    padding: 16,
    width: '48.5%',
    height: 142,
    justifyContent: 'space-between',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircleCrypto: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircleFiat: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#151A24',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D3548',
    overflow: 'hidden',
  },
  flagImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  codeText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nameText: {
    color: '#6F7F9F',
    fontSize: 11,
    marginTop: 4,
  },
  priceContainer: {
    marginTop: 4,
  },
  priceText: {
    color: '#FFF',
    fontSize: 19,
    fontWeight: '700',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  changeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
