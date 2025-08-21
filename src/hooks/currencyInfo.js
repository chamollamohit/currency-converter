import { useState, useEffect } from 'react';

const currencyInfo = (currency) => {
    const [data, setData] = useState({})
    useEffect(() => {
        let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
        
        const fetchApi = async () => {
            const response = await fetch(url)
            const data = await response.json()
            setData(data[currency])
            
        }
        fetchApi()
    }, [currency])
    return data
}

export default currencyInfo
