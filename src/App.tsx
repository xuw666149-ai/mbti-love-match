import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import TypeSelect from './pages/TypeSelect';
import Test from './pages/Test';
import Result from './pages/Result';

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/types" element={<TypeSelect />} />
        <Route path="/test/:type" element={<Test />} />
        <Route path="/result/:type" element={<Result />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

