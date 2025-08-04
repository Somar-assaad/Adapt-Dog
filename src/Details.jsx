import { useParams,useNavigate } from "react-router-dom";
import { useState,useContext } from "react";
import Modal from "./Modal";
import { useQuery } from "@tanstack/react-query";
import fetchPet from "./fetchPet";
import Carousle from "./Carosule";
import ErrorBoundler from "./ErrorBoundler";
import AdoptedPet from "./AdoptedPet";
const Details=()=>{
  const navigate = useNavigate();
  const [, setAdoptedPet] = useContext(AdoptedPet);
    const {id}=useParams();
    const results=useQuery(["details",id],fetchPet)
    const [showModal,setShowModal]=useState(false);
  if (results.isLoading) {
    return (
      <div className="loading-pane">
        <h2 className="loader">🌀</h2>
      </div>
    );
  }

  const pet = results.data.pets[0];

  return (
    <div className="details">
      <Carousle images={pet.images}/>
      <div>
        <h1>{pet.name}</h1>
        <h2>{`${pet.animal} — ${pet.breed} — ${pet.city}, ${pet.state}`}</h2>
        <button onClick={()=>{setShowModal(true)}}>Adopt {pet.name}</button>
        <p>{pet.description}</p>
        {
          showModal?(
            <Modal>
              <div>
                <p>Would you like to adopt {pet.name}</p>
                <div className="buttons">
                  <button onClick={()=>{setAdoptedPet(pet);navigate("/")}}>Yes</button>
                  <button onClick={()=>{setShowModal(false)}}>No</button>
                </div>
              </div>
            </Modal>
          ):null
        }
      </div>
    </div>
  );

};
//function DetailsErrorBoundary(props) {
  //<ErrorBoundler>
   // <Details {...props}/>
  //</ErrorBoundler>
//}
export  default function DetailsErrorBoundary(props) {
  return (
    <ErrorBoundler>
      <Details {...props} />
    </ErrorBoundler>
  );
}