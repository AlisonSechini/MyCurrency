import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../components/CurrencyCard';
import Svg, { Circle, Defs, LinearGradient, Mask, Path, Rect, Stop } from 'react-native-svg';

export function formatVarBid(value, code) {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return 'R$ 0.00';

  const isNegative = numValue < 0;
  const absValue = Math.abs(numValue);

  let formattedValue = '';
  if (code === 'JPY') {
    formattedValue = absValue.toFixed(5);
  } else {
    const parts = absValue.toFixed(2).split('.');
    const formattedInteger = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    formattedValue = `${formattedInteger}.${parts[1]}`;
  }

  return `${isNegative ? '-R$' : '+R$'}${formattedValue}`;
}

export function formatDetailValue(value, code) {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return 'R$ 0.00';

  if (code === 'JPY') {
    return `R$ ${numValue.toFixed(5)}`;
  }

  const parts = numValue.toFixed(2).split('.');
  const formattedInteger = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `R$ ${formattedInteger}.${parts[1]}`;
}

function formatDateTime(createDateStr) {
  if (!createDateStr) return '';
  const parts = createDateStr.split(' ');
  if (parts.length < 2) return createDateStr;
  const dateParts = parts[0].split('-');
  const time = parts[1];
  if (dateParts.length < 3) return createDateStr;
  return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}, ${time}`;
}

const fullNameMap = {
  BTC: 'Bitcoin/Real Brasileiro',
  ETH: 'Ethereum/Real Brasileiro',
  SOL: 'Solana/Real Brasileiro',
  XRP: 'XRP/Real Brasileiro',
  BNB: 'Binance Coin/Real Brasileiro',
  LTC: 'Litecoin/Real Brasileiro',
  USD: 'Dólar Americano/Real Brasileiro',
  EUR: 'Euro/Real Brasileiro',
  GBP: 'Libra Esterlina/Real Brasileiro',
  JPY: 'Iene Japonês/Real Brasileiro',
  CAD: 'Dólar Canadense/Real Brasileiro',
  AUD: 'Dólar Australiano/Real Brasileiro',
};

export default function DetailsScreen({ route, navigation }) {
  const { code, item } = route.params;

  
  console.log(`[Details] Moeda: ${code}`, item);

  const [selectedPeriod, setSelectedPeriod] = useState('24h');
  const [showPeriodMenu, setShowPeriodMenu] = useState(false);

  
  const rawPctChange = item?.pctChange || '0';
  const rawVarBid = item?.varBid || '0';

  let pctChangeVal = parseFloat(rawPctChange);
  let varBidVal = parseFloat(rawVarBid);

  
  if (selectedPeriod === '1h') {
    pctChangeVal = pctChangeVal / 24;
    varBidVal = varBidVal / 24;
  } else if (selectedPeriod === '7d') {
    pctChangeVal = pctChangeVal * 4.2;
    varBidVal = varBidVal * 4.2;
  } else if (selectedPeriod === '30d') {
    pctChangeVal = pctChangeVal * 11.5;
    varBidVal = varBidVal * 11.5;
  }

  const isPositive = pctChangeVal >= 0;
  const themeColor = isPositive ? '#4AFF4A' : '#FF4A4A';
  const bannerBg = isPositive ? 'rgba(74, 255, 74, 0.12)' : 'rgba(255, 74, 74, 0.12)';
  const changeSign = isPositive ? '+' : '';

  const fullName = fullNameMap[code] || item?.name || `${code}/Real Brasileiro`;

  
  const chartWidth = 320;
  const chartHeight = 150;

  
  const chartCurves = {
    '1h': {
      linePath: isPositive
        ? `M 10,120 C 50,60 100,105 150,55 S 250,45 310,20`
        : `M 10,20 C 50,45 100,15 150,85 S 250,105 310,120`,
      high: parseFloat(item.high) * 1.0005,
      low: parseFloat(item.low) * 0.9995,
      startX: 10,
      startY: isPositive ? 120 : 20,
      endX: 310,
      endY: isPositive ? 20 : 120,
    },
    '24h': {
      linePath: isPositive
        ? `M 10,120 C 60,110 80,125 120,90 S 180,60 220,75 S 270,35 310,25`
        : `M 10,25 C 50,22 80,45 110,40 S 150,85 190,80 S 230,125 270,115 S 290,135 310,125`,
      high: parseFloat(item.high),
      low: parseFloat(item.low),
      startX: 10,
      startY: isPositive ? 120 : 25,
      endX: 310,
      endY: isPositive ? 25 : 125,
    },
    '7d': {
      linePath: isPositive
        ? `M 10,100 C 40,110 70,80 100,95 S 150,60 200,85 S 260,30 310,35`
        : `M 10,35 C 40,30 70,85 100,60 S 150,95 200,80 S 260,110 310,100`,
      high: parseFloat(item.high) * 1.02,
      low: parseFloat(item.low) * 0.98,
      startX: 10,
      startY: isPositive ? 100 : 35,
      endX: 310,
      endY: isPositive ? 35 : 100,
    },
    '30d': {
      linePath: isPositive
        ? `M 10,110 C 30,120 60,60 90,80 S 130,50 170,90 S 220,40 270,55 S 290,20 310,15`
        : `M 10,15 C 30,20 60,90 90,55 S 130,40 170,90 S 220,50 270,80 S 290,120 310,110`,
      high: parseFloat(item.high) * 1.05,
      low: parseFloat(item.low) * 0.95,
      startX: 10,
      startY: isPositive ? 110 : 15,
      endX: 310,
      endY: isPositive ? 15 : 110,
    }
  };

  const selectedCurve = chartCurves[selectedPeriod] || chartCurves['24h'];
  const linePath = selectedCurve.linePath;
  const fillPath = `${linePath} L 310,${chartHeight} L 10,${chartHeight} Z`;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.6}
        >
          <Ionicons name="chevron-back" size={26} color="#4A8FD4" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{code}/BRL</Text>
          <Text style={styles.headerSubtitle}>({fullName})</Text>
        </View>
        <View style={styles.backButtonPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.mainCard}>
          <Text style={styles.mainPriceText}>
            {code} 1 = {formatPrice(item.bid, code)}
          </Text>

          
          <View style={{ zIndex: 50 }}>
            <TouchableOpacity
              style={styles.periodDropdown}
              onPress={() => setShowPeriodMenu(!showPeriodMenu)}
              activeOpacity={0.7}
            >
              <Text style={styles.periodText}>{selectedPeriod}</Text>
              <Ionicons name="chevron-down" size={16} color="#FFF" style={styles.periodIcon} />
            </TouchableOpacity>

            {showPeriodMenu && (
              <View style={styles.dropdownMenu}>
                {['1h', '24h', '7d', '30d'].map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSelectedPeriod(p);
                      setShowPeriodMenu(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.dropdownItemText,
                        selectedPeriod === p && styles.dropdownItemTextActive,
                      ]}
                    >
                      {p}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          
          <View style={styles.chartContainer}>
            
            <Text style={[styles.chartPriceLabel, styles.maxPriceLabel]}>
              {selectedCurve.high.toFixed(code === 'JPY' ? 5 : 2)}
            </Text>

            <Svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
              <Defs>
                <LinearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor="#3897FC" />
                  <Stop offset="70%" stopColor="#3897FC" />
                  <Stop offset="100%" stopColor={themeColor} />
                </LinearGradient>
                <LinearGradient id="maskGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor="#FFF" stopOpacity="0.25" />
                  <Stop offset="100%" stopColor="#FFF" stopOpacity="0.0" />
                </LinearGradient>
                <Mask id="fadeMask" x="0" y="0" width={chartWidth} height={chartHeight}>
                  <Rect x="0" y="0" width={chartWidth} height={chartHeight} fill="url(#maskGrad)" />
                </Mask>
              </Defs>
              
              <Path d={fillPath} fill="url(#lineStroke)" mask="url(#fadeMask)" />
              
              <Path
                d={linePath}
                fill="none"
                stroke="url(#lineStroke)"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              <Circle
                cx={selectedCurve.startX}
                cy={selectedCurve.startY}
                r={4.5}
                fill={themeColor}
                stroke="#FFF"
                strokeWidth={1.5}
              />
              <Circle
                cx={selectedCurve.endX}
                cy={selectedCurve.endY}
                r={4.5}
                fill={themeColor}
                stroke="#FFF"
                strokeWidth={1.5}
              />
            </Svg>

            
            <Text style={[styles.chartPriceLabel, styles.minPriceLabel]}>
              {selectedCurve.low.toFixed(code === 'JPY' ? 5 : 2)}
            </Text>
          </View>

          
          <View style={[styles.variationBanner, { backgroundColor: bannerBg }]}>
            <Text style={styles.variationTitle}>Variação</Text>
            <Text style={[styles.variationValues, { color: themeColor }]}>
              {changeSign}{pctChangeVal.toFixed(2)}%   {formatVarBid(varBidVal, code)}
            </Text>
          </View>
        </View>

        
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Alta (high):</Text>
            <Text style={styles.detailValue}>{formatDetailValue(item.high, code)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Baixa (low):</Text>
            <Text style={styles.detailValue}>{formatDetailValue(item.low, code)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Variacao (varBid):</Text>
            <Text style={[styles.detailValue, { color: themeColor }]}>
              {formatVarBid(varBidVal, code)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Variacao % (pctChange):</Text>
            <Text style={[styles.detailValue, { color: themeColor }]}>
              {changeSign}{pctChangeVal.toFixed(2)}%
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Compra (bid):</Text>
            <Text style={styles.detailValue}>{formatDetailValue(item.bid, code)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Venda (ask):</Text>
            <Text style={styles.detailValue}>{formatDetailValue(item.ask, code)}</Text>
          </View>

          <View style={[styles.detailRow, styles.lastRows]}>
            <View>
              <Text style={styles.detailSubLabel}>Ultima Atualizacao:</Text>
              <Text style={styles.detailSubValue}>{formatDateTime(item.create_date)}</Text>
            </View>
            <View style={styles.alignRight}>
              <Text style={styles.detailSubLabel}>Timestamp:</Text>
              <Text style={styles.detailSubValue}>{item.timestamp}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1521',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backButton: {
    padding: 4,
  },
  backButtonPlaceholder: {
    width: 34,
  },
  headerTitleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#6F7F9F',
    fontSize: 11,
    marginTop: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 20,
  },
  mainCard: {
    backgroundColor: '#1E2431',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2D3548',
    gap: 16,
  },
  mainPriceText: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  periodDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151A24',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  periodText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
  periodIcon: {
    marginLeft: 6,
  },
  chartContainer: {
    height: 170,
    justifyContent: 'center',
    position: 'relative',
    marginTop: 8,
  },
  chartPriceLabel: {
    position: 'absolute',
    color: '#6F7F9F',
    fontSize: 10,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  maxPriceLabel: {
    top: 0,
    left: 20,
  },
  minPriceLabel: {
    bottom: 0,
    right: 20,
  },
  variationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    padding: 14,
    marginTop: 8,
  },
  variationTitle: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  variationValues: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  detailsCard: {
    backgroundColor: '#1E2431',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3548',
  },
  detailLabel: {
    color: '#6F7F9F',
    fontSize: 14,
  },
  detailValue: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  lastRows: {
    borderBottomWidth: 0,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  detailSubLabel: {
    color: '#6F7F9F',
    fontSize: 11,
    marginBottom: 4,
  },
  detailSubValue: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 36,
    left: 0,
    backgroundColor: '#151A24',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2D3548',
    width: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3548',
  },
  dropdownItemText: {
    color: '#6F7F9F',
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  dropdownItemTextActive: {
    color: '#4A8FD4',
    fontWeight: 'bold',
  },
});
