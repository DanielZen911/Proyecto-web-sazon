import { createContext, useContext, useState } from 'react';
const SearchContext = createContext(null);
export function SearchProvider({ children }) { 
    const [terminoBusqueda, setTerminoBusqueda] = useState('');
    const limpiarBusqueda = () => setTerminoBusqueda(''); 
    return (
        <SearchContext.Provider
        value={{
            terminoBusqueda,
            setTerminoBusqueda,
            limpiarBusqueda,
            }}
            >
                 {children}
                 </SearchContext.Provider>
    );
    }
export function UseSearch(){
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearch debe utilizarse dentro de un <Searchprovider>');
         }
        return context;
        }