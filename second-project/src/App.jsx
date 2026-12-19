import Card from "./component/card"; 
import Navbar from "./component/navbar";

function app(){
  return(
    <div>
      <div className="card">
          <h3>Simple card</h3>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni, maiores.</p>
      </div>
      {Card()}
      {Card()}
      {Card()}
      <Navbar />
    </div>
  )
}

export default app;