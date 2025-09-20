import { useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './theme';
import { Routes, Route } from 'react-router-dom';
import Home from './page/Home';
import Accessories from './page/category/Aksesssuar'; // ✅ to‘g‘ri nom
import Electronics from './page/category/Elektronika';
import Kitoblar from './page/category/Kitoblar';
import Sports from './page/category/Sport';
import Maishiy from './page/category/Maishiy_texnika';
import Qurilish from './page/category/Qurilish_tamirlash';
import Xobbiy from './page/category/xobbi_ijod';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/accessories" element={<Accessories />} />
        <Route path="/category/electronics" element={<Electronics />} />
        <Route path="/category/kitoblar" element={<Kitoblar />} />
        <Route path="/category/sport" element={<Sports />} />
        <Route path="/category/maishiy" element={<Maishiy />} />
        <Route path="/category/qurilish" element={<Qurilish />} />
        <Route path="/category/xobbiy" element={<Xobbiy />} />
      </Routes>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
