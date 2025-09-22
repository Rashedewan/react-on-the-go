import React, { useState }  from 'react';
import './country.css'

const Country = ({country, handleVisitedCountry}) => {
   
    const [visited, setVisited] = useState(false)
    const handleVisited = () => {
        // if(visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }
        setVisited(!visited)
        handleVisitedCountry(country)
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            
            <p><b>Name: {country.name.common}</b></p>
            <p>Capital: {country.capital.capital[0]}</p>
            <p>Area: {country.area.area} - {country.area.area > 300000? 'Big Country':'Small Country'}</p>
            <p>Region: {country.region.region}</p>
            <p>Population: {country.population.population}</p>
            <button onClick={handleVisited}>{visited ? "visited":"not visited"}</button>
        </div>
    );
};

export default Country;