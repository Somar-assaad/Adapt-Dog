async function fetchbreed({ queryKey }) {
    const animal=queryKey[1];
    const res=await fetch(`http://pets-v2.dev-apis.com/breeds?animal=${animal}`);
    if (!res.ok){
        throw new Error(`breed ${animal} not ok`);
    }
    if (!animal) return [];
    return res.json();
}
export default fetchbreed