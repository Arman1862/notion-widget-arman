import './App.css';
import TimeDisplay from './components/TimeDisplay';
import WeatherDisplay from './components/WeatherDisplay';
import AudioPlayer from './components/AudioPlayer';

const LOFI_SRC = 'https://example.com/lofi-stream.mp3'; 

function App() {
  return (
    <div className="widget-container"> 
    {/* <h1>Halo</h1> */}
      
      <div style={{ position: 'relative', marginBottom: '10px' }}>
        <img 
          src="url_gambar_isabelle_atau_lofi_kamu.jpg" 
          alt="Lofi Vibe" 
          style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
        />
        <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: 'white', textShadow: '1px 1px 2px #000' }}>
          <TimeDisplay />
        </div>
      </div>
      
      <WeatherDisplay city="Jakarta" /> 

      <AudioPlayer src={LOFI_SRC} />

      <h3 style={{ marginTop: '20px', color: '#fff' }}>Daily Activity</h3>
      
    </div>
  );
}

export default App;