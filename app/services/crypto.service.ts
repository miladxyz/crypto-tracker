import axios from 'axios';

class CryptoService {
  async fetchCryptoData(page: number = 1, limit: number = 50): Promise<Crypto[]> {
    const start = (page - 1) * limit + 1;
    
    try {
      const response = await axios.get(`/api/crypto?start=${start}&limit=${limit}`);
      return response.data.data.cryptoCurrencyList;
    } catch (error) {
      console.error('Crypto service error:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }
}

export const cryptoService = new CryptoService();