import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ThiagoPage from './pages/ThiagoPage';
import AndressaPage from './pages/AndressaPage';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/thiago" element={<ThiagoPage />} />
          <Route path="/andressa" element={<AndressaPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
