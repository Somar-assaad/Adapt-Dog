import { createRoot } from "react-dom/client"; 
import SearchParas from "./SearchParas";
import { Link,BrowserRouter,Route,Routes } from "react-router-dom";
import { QueryClient,QueryClientProvider } from "@tanstack/react-query";
import Details from "./Details";
import AdoptedPet from "./AdoptedPet";
import { useState } from "react";
  const App = () => {
    const adopted=useState(null);
    const queryClient=new QueryClient({
      defaultOptions:{
        queries:{
          staleTime:Infinity,
          cacheTime:Infinity,
        }
      }
    })
    return(
      <div>
      <BrowserRouter>
      <AdoptedPet.Provider value={adopted}>
      <QueryClientProvider client={queryClient}>
      <header>
        <Link to="/">Adopt me</Link>
      </header>
      
      <Routes>
        <Route path="/details/:id" element={<Details/>}/>
        <Route path="/" element={<SearchParas/>}/>
      </Routes>
      </QueryClientProvider>
      </AdoptedPet.Provider>
      </BrowserRouter>
    </div>
    )

    
  };
  
  const container = document.getElementById("root");
  const root = createRoot(container);
  root.render(<App />);
  