async function fetchParams({queryKey}){
    const {location,animal,breed}=queryKey[1];
    const res=await fetch(`http://pets-v2.dev-apis.com/pets?animal=${animal}&location=${location}&breed=${breed}`);
    if(!res.ok){
        throw new Error(`Error in fetch data for ${animal}, ${location}, ${breed}`)
    }
    return res.json();
}
export default fetchParams;