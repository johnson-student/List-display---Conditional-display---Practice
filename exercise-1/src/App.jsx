import Header from "./components/Header";
import Scores from "./components/Scores";
import {JAVA_RESULTS} from "./data"
function App() {
  return (
    <>
      <Header batchName="Students results for (fake batch name)"/>
      <Scores courseName="JAVA" courseResults={JAVA_RESULTS}/>
      
    </>
  );
}

export default App;
