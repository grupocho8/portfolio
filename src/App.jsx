import PortfolioHub from './pages/portfolio/PortfolioHub';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans antialiased">
      {/* Aquí estamos inyectando el Hub principal que Gemini generó */}
      <PortfolioHub />
    </div>
  );
}

export default App;