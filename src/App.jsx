import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import History from './pages/History.jsx';
import Liturgy from './pages/Liturgy.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="history" element={<History />} />
        <Route path="liturgy" element={<Liturgy />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
