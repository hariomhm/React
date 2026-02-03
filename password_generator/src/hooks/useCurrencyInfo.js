import { useEffect, useState } from "react"

    const useCurrencyInfo = (from) => {
        const [data, setData] = useState({});
        useEffect(()=>{
        fetch(`https://v6.exchangerate-api.com/v6/8786055a269845affa075053/latest/${from}`)
        .then((res) => res.json())
        .then((res) => setData(res["conversion_rates"]))
        },[from])
        return data;
    }

    export default useCurrencyInfo;