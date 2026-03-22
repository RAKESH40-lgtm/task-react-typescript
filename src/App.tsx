import Inputfield from "./components/Inputfield";

const App: React.FC = () => {
  return <div className="w-[100vw] h-[100vh] bg-blue-600 flex flex-col items-center">
    <span className="text-white mt-4 text-2xl z-[1]">Taskify</span>
    <Inputfield/>
  </div>;
};
export default App;
