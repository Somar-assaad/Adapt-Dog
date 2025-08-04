import { useQuery } from "@tanstack/react-query";
import fetchbreed from "./fetchbreed";
export default function useBreedList(animal) {
const result=useQuery(['breeds',animal],fetchbreed);
return [result?.data?.breeds??[],result.status] 
  
}