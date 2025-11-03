import { Header } from './component/Header';
import { Profile } from './component/Profile';
import { Services } from './component/Services';
import { Portfolio } from './component/Portfolio';
import { Clients } from './component/Clients';
import { Contact } from './component/Contact';
import './index.css';

const App = function App() {
  return (
    <>
      <Header />
      <main>
        <Profile />
        <Services />
        <Portfolio />
        <Clients />
        <Contact />
      </main>
    </>
  );
};

export default App;