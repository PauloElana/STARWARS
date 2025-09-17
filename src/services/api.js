
export const STAR_WARS_APIS = [
    {
      name: 'SWAPI Online',
      baseURL: 'https://swapi.online/api',
      peopleEndpoint: '/people',
      description: 'API mais estável e rápida',
      active: true,
    },
    {
      name: 'SWAPI Original',
      baseURL: 'https://swapi.dev/api',
      peopleEndpoint: '/people',
      description: 'API oficial original',
      active: true,
    },
  ];
  
  export const API_CONFIG = {
    timeout: 10000, 
    retries: 2, 
    searchDelay: 500, 
  };
  
  export const buildSearchURL = (api, query) => {
    return `${api.baseURL}${api.peopleEndpoint}?search=${encodeURIComponent(query)}`;
  };
  
  export const testAPIConnection = async (api) => {
    try {
      const testURL = `${api.baseURL}${api.peopleEndpoint}1/`; 
      const response = await fetch(testURL, {
        method: 'GET',
        timeout: API_CONFIG.timeout,
      });
  
      if (response.ok) {
        const data = await response.json();
        return {
          success: true,
          api: api.name,
          character: data.name || 'Dados recebidos',
          responseTime: Date.now(),
        };
      }
  
      return {
        success: false,
        api: api.name,
        error: `HTTP ${response.status}`,
      };
    } catch (error) {
      return {
        success: false,
        api: api.name,
        error: error.message,
      };
    }
  };
  
  export const searchCharactersWithFallback = async (query) => {
    if (!query.trim()) {
      return { results: [], source: null };
    }
  
    const activeAPIs = STAR_WARS_APIS.filter(api => api.active);
    let lastError = null;
  
    for (const api of activeAPIs) {
      try {
        console.log(`🔍 Tentando buscar "${query}" em ${api.name}...`);
        
        const searchURL = buildSearchURL(api, query);
        const response = await fetch(searchURL, {
          method: 'GET',
          timeout: API_CONFIG.timeout,
        });
  
        if (response.ok) {
          const data = await response.json();
          console.log(`✅ ${api.name} retornou ${data.results?.length || 0} resultados`);
          console.log(`Dados brutos da API ${api.name} para a query "${query}":`, JSON.stringify(data, null, 2));
          
          let actualResults = [];
          if (Array.isArray(data)) {
            actualResults = data;
          } else if (data && Array.isArray(data.results)) {
            actualResults = data.results;
          }

          return {
            results: actualResults,
            source: api.name,
            success: true,
          };
        }
  
        lastError = `${api.name}: HTTP ${response.status}`;
      } catch (error) {
        console.log(`❌ Erro em ${api.name}:`, error.message);
        lastError = `${api.name}: ${error.message}`;
        continue; 
      }
    }
  
    return {
      results: [],
      source: null,
      success: false,
      error: lastError || 'Todas as APIs estão indisponíveis',
    };
  };
  
  export const POPULAR_CHARACTERS = [
    'luke skywalker',
    'princess leia',
    'han solo',
    'darth vader',
    'obi-wan kenobi',
    'yoda',
    'chewbacca',
    'r2-d2',
    'c-3po',
    'lando calrissian',
  ];
  
  export const getCharacterSuggestions = (query) => {
    if (!query.trim()) return POPULAR_CHARACTERS.slice(0, 5);
    
    const lowerQuery = query.toLowerCase();
    return POPULAR_CHARACTERS.filter(char => 
      char.includes(lowerQuery)
    ).slice(0, 3);
  };
  
  export const validateAPIResponse = (data) => {
    if (!data) return false;
    if (!Array.isArray(data.results)) return false;
    
    return data.results.length === 0 || data.results.some(char => 
      char.name && typeof char.name === 'string'
    );
  };
  
  export class APIStatus {
    static instance = null;
    
    constructor() {
      if (APIStatus.instance) {
        return APIStatus.instance;
      }
      
      this.status = new Map();
      APIStatus.instance = this;
    }
    
    updateStatus(apiName, isWorking, lastTested = new Date()) {
      this.status.set(apiName, {
        working: isWorking,
        lastTested,
        attempts: (this.status.get(apiName)?.attempts || 0) + 1,
      });
    }
    
    getStatus(apiName) {
      return this.status.get(apiName) || {
        working: null,
        lastTested: null,
        attempts: 0,
      };
    }
    
    getAllStatus() {
      const result = {};
      for (const [api, status] of this.status.entries()) {
        result[api] = status;
      }
      return result;
    }
  }
  
  export const apiStatus = new APIStatus();
  