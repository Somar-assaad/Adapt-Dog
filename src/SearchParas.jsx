import {  useState,useContext } from "react";
import useBreedList from "./useBreedList";
import Result from "./Result";
import { useQuery } from "@tanstack/react-query";
import fetchParams from "./fetchParams";
import AdoptedPet from "./AdoptedPet";
const SearchParas = () => {
    const [adopted]=useContext(AdoptedPet);
    const ANIMALS = ["bird", "cat", "dog", "rabbit", "reptile"];
    const [animal, updateAnimal] = useState("");
    const [breeds] = useBreedList(animal);
   const [searchParams,setsearchParams]=useState({
    location:"",
    animal:"",
    breed:""
   });
   const result=useQuery(["search",searchParams],fetchParams);
   const pets=result?.data?.pets??[]; 
   return(
        <div className="search-params">
        <form 
          onSubmit={(e)=>{
          e.preventDefault();
          const formData=new FormData(e.target);
          const obj={
            location:formData.get('location')??"",
            animal:formData.get('animal')??"",
            breed:formData.get('breed')??""
          }
          setsearchParams(obj);
        }}>
          {
          adopted ? (
            <div className="pet image-container">
              <img src={adopted.images[0]} alt={adopted.name} />
            </div>
          ) : null // you have to remove this semi-colon, my auto-formatter adds it back if I delete it
        }
        
          <label htmlFor="location">
            Location
            <input
             id="location" 
             name="location" 
             placeholder="Location" 
            />
          </label>
          <label htmlFor="animal">
                        Animal
                     <select
                         id="animal"
                         value={animal}
                         name='animal'
                         onChange={(e) => {
                            updateAnimal(e.target.value);
                            
                         }}
                         onBlur={(e) => {
                            updateAnimal(e.target.value);
                           
                         }}
  >
             <option />
                    {ANIMALS.map((animal) => (
                     <option key={animal} value={animal}>
                        {animal}
                     </option>
                     ))}
                </select>
                </label>
<label htmlFor="breed">
          Breed
          <select
            disabled={!breeds.length}
            id="breed"
            name="breed"
            
          >
            <option />
            {breeds.map((breed) => (
              <option key={breed} value={breed}>
                {breed}
              </option>
            ))}
          </select>
        </label>
          <button>Submit</button>
        </form>
       < Result pets={pets} />
      </div>
    )
}
export default SearchParas;