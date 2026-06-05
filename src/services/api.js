

const DUMMY_JSON_URL = 'https://dummyjson.com';
const AWESOME_API_URL = 'https://economia.awesomeapi.com.br';

export const api = {
  
  async login(username, password) {
    try {
      const response = await fetch(`${DUMMY_JSON_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          
          expiresInMins: 60, 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erro ao realizar login');
      }

      return data;
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  },

  
  async getRates() {
    const pairs = [
      'BTC-BRL', 'ETH-BRL', 'SOL-BRL', 'XRP-BRL', 'BNB-BRL', 'LTC-BRL',
      'USD-BRL', 'EUR-BRL', 'GBP-BRL', 'JPY-BRL', 'CAD-BRL', 'AUD-BRL'
    ].join(',');

    try {
      const response = await fetch(`${AWESOME_API_URL}/last/${pairs}`, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
        }
      });
      
      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        throw new Error(`Status ${response.status} - ${errorBody || 'Sem corpo de resposta'}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('Erro ao buscar cotações da API real, usando dados locais de fallback:', error);
      return fallbackRates;
    }
  }
};

const fallbackRates = {
  "BTCBRL": {
    "code": "BTC",
    "codein": "BRL",
    "name": "Bitcoin/Real Brasileiro",
    "high": "378073",
    "low": "366534",
    "varBid": "-6113",
    "pctChange": "-1.62",
    "bid": "370887",
    "ask": "370888",
    "timestamp": "1780009148",
    "create_date": "2026-05-28 19:59:08"
  },
  "ETHBRL": {
    "code": "ETH",
    "codein": "BRL",
    "name": "Ethereum/Real Brasileiro",
    "high": "10285.12",
    "low": "9900",
    "varBid": "-129.3",
    "pctChange": "-1.26",
    "bid": "10130.7",
    "ask": "10130.71",
    "timestamp": "1780009151",
    "create_date": "2026-05-28 19:59:11"
  },
  "SOLBRL": {
    "code": "SOL",
    "codein": "BRL",
    "name": "Solana/Real Brasileiro",
    "high": "419.3",
    "low": "405",
    "varBid": "-3.7",
    "pctChange": "-0.88",
    "bid": "414.2",
    "ask": "414.3",
    "timestamp": "1780009149",
    "create_date": "2026-05-28 19:59:09"
  },
  "XRPBRL": {
    "code": "XRP",
    "codein": "BRL",
    "name": "XRP/Real Brasileiro",
    "high": "6.735",
    "low": "6.435",
    "varBid": "-0.001",
    "pctChange": "-0.01",
    "bid": "6.637",
    "ask": "6.639",
    "timestamp": "1780009146",
    "create_date": "2026-05-28 19:59:06"
  },
  "BNBBRL": {
    "code": "BNB",
    "codein": "BRL",
    "name": "Binance Coin/Real Brasileiro",
    "high": "3292",
    "low": "3182",
    "varBid": "-51",
    "pctChange": "-1.55",
    "bid": "3225",
    "ask": "3226",
    "timestamp": "1780009151",
    "create_date": "2026-05-28 19:59:11"
  },
  "LTCBRL": {
    "code": "LTC",
    "codein": "BRL",
    "name": "Litecoin/Real Brasileiro",
    "high": "263.8",
    "low": "255.8",
    "varBid": "-1.9",
    "pctChange": "-0.72",
    "bid": "260.9",
    "ask": "261.2",
    "timestamp": "1780009146",
    "create_date": "2026-05-28 19:59:06"
  },
  "USDBRL": {
    "code": "USD",
    "codein": "BRL",
    "name": "Dólar Americano/Real Brasileiro",
    "high": "5.0834",
    "low": "5.0155",
    "varBid": "-0.0215",
    "pctChange": "-0.42",
    "bid": "5.0514",
    "ask": "5.0544",
    "timestamp": "1780009133",
    "create_date": "2026-05-28 19:58:53"
  },
  "EURBRL": {
    "code": "EUR",
    "codein": "BRL",
    "name": "Euro/Real Brasileiro",
    "high": "5.9066",
    "low": "5.8513",
    "varBid": "-0.0069",
    "pctChange": "-0.11",
    "bid": "5.8789",
    "ask": "5.8927",
    "timestamp": "1780009119",
    "create_date": "2026-05-28 19:58:39"
  },
  "GBPBRL": {
    "code": "GBP",
    "codein": "BRL",
    "name": "Libra Esterlina/Real Brasileiro",
    "high": "6.8206",
    "low": "6.7413",
    "varBid": "-0.0265",
    "pctChange": "-0.38",
    "bid": "6.7796",
    "ask": "6.7981",
    "timestamp": "1780009149",
    "create_date": "2026-05-28 19:59:09"
  },
  "JPYBRL": {
    "code": "JPY",
    "codein": "BRL",
    "name": "Iene Japonês/Real Brasileiro",
    "high": "0.03189",
    "low": "0.03149",
    "varBid": "-0.000076",
    "pctChange": "-0.23",
    "bid": "0.031716",
    "ask": "0.031735",
    "timestamp": "1780009133",
    "create_date": "2026-05-28 19:58:53"
  },
  "CADBRL": {
    "code": "CAD",
    "codein": "BRL",
    "name": "Dólar Canadense/Real Brasileiro",
    "high": "3.6676",
    "low": "3.6423",
    "varBid": "0.00109",
    "pctChange": "0.02",
    "bid": "3.6609",
    "ask": "3.6696",
    "timestamp": "1780009119",
    "create_date": "2026-05-28 19:58:39"
  },
  "AUDBRL": {
    "code": "AUD",
    "codein": "BRL",
    "name": "Dólar Australiano/Real Brasileiro",
    "high": "3.6218",
    "low": "3.5926",
    "varBid": "0.00010",
    "pctChange": "0.00",
    "bid": "3.6144",
    "ask": "3.6229",
    "timestamp": "1780009119",
    "create_date": "2026-05-28 19:58:39"
  }
};
