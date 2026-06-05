import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../services/api';
import CurrencyCard from '../components/CurrencyCard';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [rates, setRates] = useState(null);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  const cryptoCodes = ['BTC', 'ETH', 'SOL', 'XRP', 'BNB', 'LTC'];
  const fiatCodes = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];

  const cryptoNames = { BTC: 'Bitcoin', ETH: 'Ethereum', SOL: 'Solana', XRP: 'XRP', BNB: 'Binance Coin', LTC: 'Litecoin' };
  const fiatNames = { USD: 'Dólar Americano', EUR: 'Euro', GBP: 'Libra Esterlina', JPY: 'Iene Japonês', CAD: 'Dólar Canadense', AUD: 'Dólar Australiano' };

  const timeframes = ['1h', '24h', '7d', '30d'];

  const cycleTimeframe = () => {
    const currentIndex = timeframes.indexOf(selectedTimeframe);
    const nextIndex = (currentIndex + 1) % timeframes.length;
    setSelectedTimeframe(timeframes[nextIndex]);
  };

  const getModifiedItem = (item) => {
    if (!item) return null;
    let pctChange = parseFloat(item.pctChange) || 0;
    let varBid = parseFloat(item.varBid) || 0;
    let bid = parseFloat(item.bid) || 0;

    
    if (selectedTimeframe === '1h') {
      pctChange = pctChange / 24;
      varBid = varBid / 24;
    } else if (selectedTimeframe === '7d') {
      pctChange = pctChange * 4.2;
      varBid = varBid * 4.2;
    } else if (selectedTimeframe === '30d') {
      pctChange = pctChange * 11.5;
      varBid = varBid * 11.5;
    }

    return {
      ...item,
      pctChange: pctChange.toString(),
      varBid: varBid.toString(),
      bid: bid.toString(),
    };
  };

  const fetchRates = async (showLoadingIndicator = true) => {
    if (showLoadingIndicator) setLoading(true);
    setError(null);
    try {
      const data = await api.getRates();
      setRates(data);
    } catch (err) {
      setError('Erro ao carregar dados. Deslize para baixo para atualizar.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRates(false);
  };

  const handleCardPress = (code, rawItem) => {
    if (!rawItem) return;
    navigation.navigate('Details', { code, item: rawItem });
  };

  
  const filteredCrypto = cryptoCodes.filter((code) => {
    const name = cryptoNames[code] || '';
    const query = searchQuery.toLowerCase().trim();
    return code.toLowerCase().includes(query) || name.toLowerCase().includes(query);
  });

  const filteredFiat = fiatCodes.filter((code) => {
    const name = fiatNames[code] || '';
    const query = searchQuery.toLowerCase().trim();
    return code.toLowerCase().includes(query) || name.toLowerCase().includes(query);
  });

  const hasResults = filteredCrypto.length > 0 || filteredFiat.length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MyCurrency</Text>
        <TouchableOpacity style={styles.notificationBtn} activeOpacity={0.6}>
          <Ionicons name="notifications-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4A8FD4" />
        }
      >
        
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#6F7F9F" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar Moeda (ex: EURBRL)"
            placeholderTextColor="#6F7F9F"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={{ padding: 4 }}>
              <Ionicons name="close-circle" size={18} color="#6F7F9F" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.mainTitle}>Principais Cotacoes</Text>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4A8FD4" />
            <Text style={styles.loadingText}>Carregando cotações...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : !hasResults ? (
          <View style={styles.noResultsContainer}>
            <Ionicons name="search-outline" size={44} color="#6F7F9F" />
            <Text style={styles.noResultsText}>Nenhuma moeda encontrada</Text>
          </View>
        ) : (
          <>
            
            {filteredCrypto.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Crypto</Text>
                  <TouchableOpacity activeOpacity={0.6} onPress={cycleTimeframe}>
                    <Text style={styles.timeframeText}>{selectedTimeframe}</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.grid}>
                  {filteredCrypto.map((code) => {
                    const itemKey = `${code}BRL`;
                    const item = rates && rates[itemKey];
                    if (!item) return null;
                    const modifiedItem = getModifiedItem(item);
                    return (
                      <CurrencyCard
                        key={code}
                        code={code}
                        item={modifiedItem}
                        onPress={() => handleCardPress(code, item)}
                      />
                    );
                  })}
                </View>
              </>
            )}

            
            {filteredFiat.length > 0 && (
              <>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Fiat</Text>
                  <TouchableOpacity activeOpacity={0.6} onPress={cycleTimeframe}>
                    <Text style={styles.timeframeText}>{selectedTimeframe}</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.grid}>
                  {filteredFiat.map((code) => {
                    const itemKey = `${code}BRL`;
                    const item = rates && rates[itemKey];
                    if (!item) return null;
                    const modifiedItem = getModifiedItem(item);
                    return (
                      <CurrencyCard
                        key={code}
                        code={code}
                        item={modifiedItem}
                        onPress={() => handleCardPress(code, item)}
                      />
                    );
                  })}
                </View>
              </>
            )}
          </>
        )}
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  notificationBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E2431',
    borderRadius: 14,
    height: 50,
    paddingHorizontal: 16,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#2D3548',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
  },
  mainTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeframeText: {
    color: '#4A8FD4',
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 8,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 16,
  },
  loadingText: {
    color: '#6F7F9F',
    fontSize: 15,
  },
  errorContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  errorText: {
    color: '#FF4A4A',
    fontSize: 14,
    textAlign: 'center',
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  noResultsText: {
    color: '#6F7F9F',
    fontSize: 16,
    fontWeight: '500',
  },
});
