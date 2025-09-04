import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Main from './components/Main';
import Aside from './components/Aside';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <Nav />
      <div className="content-wrapper">
        <Main />
        <Aside />
      </div>
      <Footer />
    </div>
  );
}

export default App;