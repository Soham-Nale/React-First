import Card from "./components/card";
import jobs from "./assets/jobs";

const App = ()=>{
  return (
    <div className="parent">
      {jobs.map((job) => {
        return <Card key={job.id} job={job}/>
      })}
    
    </div>
  )
}

export default App;