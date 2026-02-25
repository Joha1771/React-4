import "./App.css";
import Products from "./products/Products";
import Secundomer from "./Secundomer/Secundomer";
function App() {
  return (
    <>
      <section>
        <Products />
        <div className="pt-[100px]">
          Joha's persoal timer
          <Secundomer />
        </div>
      </section>
    </>
  );
}

export default App;
