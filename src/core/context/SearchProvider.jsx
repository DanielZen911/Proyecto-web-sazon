import { useState } from 'react'
import { SearchContext } from './SearchContext'
export function SearchProvider({ children }) { 
    const [terminoBusqueda, setTerminoBusqueda] = useState('') 
    const limpiarBusqueda = () => setTerminoBusqueda('')
    return (
        <SearchContext.Provider
        value= {{
            terminoBusqueda,
            setTerminoBusqueda,
            limpiarBusqueda,
            }}
            >
                {children}
            </SearchContext.Provider>
    )
    }