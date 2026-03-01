import './App.css'; 
import Navbar from './Components/Navbar';
import Header from './Components/Header';
import Nested from './Components/Nested';
import Greet from './Components/Greet';
import Faculty from './Components/Faculty';
import Parent from './Components/Parent';
import Counterapp from './Components/CounterApp';
import Calculator from './Components/Calculator';
import Footer from './Components/Footer';
import { Routes, Route } from"react-router-dom";
import Modern from './Components/modernjs/modern';
import UseEffectEx from './Components/UseEffectExjs/UseEffectEx';
import Clock from './Components/Clock';
import ApiWork from './Components/ApiWork';
import Textexample from './Components/Textexample/Textexample';
import Textexample2 from './Components/Textexample/Textexample2';
import AdditionContext from './Components/Textexample/AdditionContext';
import ThemeToggle from './Components/ThemeSwitcher/ThemeToggle';


function App() {
  return (
    <div className="App">
      {/* always-visible navbar */}
      <Navbar />

      {/* application routes */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Greet name="Priyansh" city="ahemdabad" />

              <main style={{ padding: '1rem' }}>
                <h1>Welcome to MyApp</h1>
                <p>
                  This is a simple React app demonstrating the Navbar
                  component
                </p>
              </main>
              <UseEffectEx />
              <Clock />
              <ApiWork />

              
            </>
          }
        />

        {/* // Define other routes here */}
        <Route path="/Faculty" element={<Faculty
                name="nilesh sir"
                department="imca"
                university="JG University"
              />} />
        <Route path="/Calculator" element={<Calculator />} />
        <Route path="/Nested" element={<Nested />} />
        <Route path="/Counter" element={<Counterapp />} />
        <Route path="/Modern" element={<Modern />} />
        <Route path="/Parent" element={<Parent name="anilbhai" city="ahemdabad" />} />
        <Route path="/Textexample" element={<Textexample />} />
        <Route path="/Textexample2" element={<Textexample2 />} />
        <Route path="/AdditionContext" element={<AdditionContext />} />
        <Route path="/ThemeToggle" element={<ThemeToggle />} />

      </Routes>

      <Footer />
    </div>
  );
}

export default App;
