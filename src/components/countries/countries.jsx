import React, { use, useState } from 'react';
import Country from '../country/country';
import './countries.css'

const Countries = ({ countriesPromise }) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    const [visitedCountries, setVisitedCountries] = useState([])

    const handleVisitedCountry = (country) => {
        console.log('visited country: ',
             country.name.common)
             const totalVisited = [...visitedCountries, country]
            setVisitedCountries(totalVisited)

    }

    return (
        <div>
            <h1>In the Countries: {countries.length}</h1>
            <p>Visited Countries: {visitedCountries.length}</p>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.ccn3.ccn3}>
                        {country.name.common}</li>)
                }
            </ol>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        handleVisitedCountry={handleVisitedCountry}
                        key={country.ccn3.ccn3}
                        country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;