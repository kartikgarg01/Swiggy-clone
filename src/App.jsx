import Category from "./Components/Category";
import Header from "./Components/Header";
import OnlineDelivery from "./Components/OnlineDelivery";
import TopRest from './Components/TopRest'
function App() {
  return (
    <div>
      {/* <h2 className="text-5xl">Hello Babu</h2> */}
      <Header/>
      <Category/>
      <TopRest/>
      <OnlineDelivery/>
    </div>  
  );
}

export default App;
