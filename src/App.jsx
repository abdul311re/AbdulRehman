
import './App.css';
import Header from './Components/Header.jsx';
import Footer from './Components/Footer.jsx';
import WebRoutes from './WebRoutes/WebRoutes';
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();

  const noHeaderFooterRoutes = ["/Portfolio"];

  const hideHeaderFooter = noHeaderFooterRoutes.includes(location.pathname);

  return (
    <>
      {!hideHeaderFooter && <Header />}

      <main className="w-full">
        <WebRoutes />
      </main>

      {!hideHeaderFooter && <Footer />}
    </>
  );
}

export default App;
