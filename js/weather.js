const WeatherAPI={
  async geocode(city){
    const url=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
    const r=await fetch(url); if(!r.ok) throw new Error('Falha na busca da cidade');
    const d=await r.json(); if(!d.results?.length) throw new Error('Cidade não encontrada'); return d.results[0];
  },
  async forecast(lat,lon){
    const params=new URLSearchParams({latitude:lat,longitude:lon,timezone:'auto',forecast_days:'7',current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m',hourly:'temperature_2m,precipitation_probability,weather_code,relative_humidity_2m,wind_speed_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max'});
    const r=await fetch(`https://api.open-meteo.com/v1/forecast?${params}`); if(!r.ok) throw new Error('Não foi possível carregar a previsão'); return r.json();
  }
};
const WEATHER_CODES={0:['Céu limpo','☀️'],1:['Predominantemente limpo','🌤️'],2:['Parcialmente nublado','⛅'],3:['Nublado','☁️'],45:['Neblina','🌫️'],48:['Neblina com geada','🌫️'],51:['Garoa fraca','🌦️'],53:['Garoa moderada','🌦️'],55:['Garoa intensa','🌧️'],61:['Chuva fraca','🌦️'],63:['Chuva moderada','🌧️'],65:['Chuva forte','🌧️'],71:['Neve fraca','🌨️'],73:['Neve moderada','🌨️'],75:['Neve forte','❄️'],80:['Pancadas fracas','🌦️'],81:['Pancadas moderadas','🌧️'],82:['Pancadas fortes','⛈️'],95:['Trovoada','⛈️'],96:['Trovoada com granizo','⛈️'],99:['Trovoada forte','⛈️']};
function weatherInfo(code){return WEATHER_CODES[code]||['Condição desconhecida','🌡️']}
