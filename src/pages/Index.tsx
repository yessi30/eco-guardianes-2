import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    console.log('History state:', window.history.state);
    try {
      if (window.history.state && window.history.state.idx > 0) {
        console.log('Navigating back');
        navigate(-1);
      } else {
        console.log('Fallback to /map');
        navigate('/map'); // Explicit fallback to a specific route
      }
    } catch (error) {
      console.error('Navigation error:', error);
      navigate('/map'); // Ensure fallback in case of errors
    }
  };

  const handleExit = () => {
    console.log('Exiting the game');
    navigate('/'); // Navigate to the home route or implement additional exit logic
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Bienvenido al Juego</h1>
      <button
        onClick={handleBack}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mb-4"
      >
        Regresar
      </button>
      <button
        onClick={handleExit}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Salir del Juego
      </button>
    </div>
  );
};

export default Index;
