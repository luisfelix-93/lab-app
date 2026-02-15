import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importa o nosso componente principal da "IDE" do laboratório
import LabView from '../src/pages/LabView';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Labs from './pages/Labs';
import Profile from './pages/Profile';
import HomePage from './pages/HomePage';
import CreateLab from './pages/CreateLab';
import Tracks from './pages/Tracks';
import TrackDetail from './pages/TrackDetail';
import AdminTracks from './pages/AdminTracks';
import CreateTrack from './pages/CreateTrack';
import EditTrack from './pages/EditTrack';
import EditLab from './pages/EditLab';
import Documentation from './pages/Documentation';
import Tutorial from './pages/Tutorial';
import About from './pages/About';

import { ToastProvider } from './components/Toast';

function App() {
  return (
    // O BrowserRouter "ativa" o roteamento para toda a aplicação
    <BrowserRouter>
      <ToastProvider>
        {/* O Routes é o container para todas as nossas rotas */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route element={<Layout />}>
            {/* ROTA PRINCIPAL:
            Quando a URL for /labs/QUALQUER-COISA, 
            ele renderiza o LabView.
          */}
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/labs" element={<Labs />} />
            <Route path="/labs/:labID" element={<LabView />} />

            <Route path="/tracks" element={<Tracks />} />
            <Route path="/tracks/:id" element={<TrackDetail />} />

            <Route path="/admin/tracks" element={<AdminTracks />} />
            <Route path="/admin/create-track" element={<CreateTrack />} />
            <Route path="/admin/tracks/:id/edit" element={<EditTrack />} />

            <Route path="/profile" element={<Profile />} />

            <Route path="/create-lab" element={<CreateLab />} />
            <Route path="/admin/labs/:id/edit" element={<EditLab />} />

            <Route path="/docs" element={<Documentation />} />
            <Route path="/tutorial" element={<Tutorial />} />
            <Route path="/about" element={<About />} />

          </Route>

        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;