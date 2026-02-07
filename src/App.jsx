import MyForm from "./components/Form";
import Counter from "./components/Counter";

function MyCars() {
  const cars = ["Ford", "BMW", "Audi"];
  return (
    <>
      <h1>My Cars:</h1>
      <ul>
        {cars.map((car, index) => (
          <li key={index}>I am a {car}</li>
        ))}
      </ul>
    </>
  );
}

function Garage() {
  return (
    <>
      <MyCars />
    </>
  );
}

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <Garage />
      <MyForm />
      <Counter />
    </>
  );
}

export default App;
