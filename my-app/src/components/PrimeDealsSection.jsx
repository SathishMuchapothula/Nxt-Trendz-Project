import { useEffect, useState } from "react";
import Cookies from 'js-cookie'
import { FaStar } from "react-icons/fa";
import { ThreeDots } from 'react-loader-spinner'

const PrimeDealsSection = () => {
    const [primeApi, setPrimeApi] = useState({
        primeDeals: [],
        apiStatus: ''
    })
    // console.log(primeApi.primeDeals)

    useEffect(() => {
        const getPrimeDeals = async() => {
            try {
                setPrimeApi(p => ({...p, apiStatus: 'IN_PROGRESS'}))
                const response = await fetch('https://apis.ccbp.in/prime-deals', {
                    headers: {
                        Authorization : `Bearer ${Cookies.get('jwt_token')}`
                    }
                })
                // console.log(response, 'response')
                const data = await response.json()
                
                if(response.ok) return setPrimeApi(p => ({...p, primeDeals: data.prime_deals, apiStatus: "SUCCESS"}))
                else {
                    setPrimeApi(p => ({...p, apiStatus: "FAILURE"}))
                } 
            }
            catch(err) {
                console.log('err', err)
            }
        }
        getPrimeDeals()
    }, [])

    return (
        <div>
            {(() => {
                switch(primeApi.apiStatus) {
                    case 'SUCCESS':
                        return <div className="grid md:grid-cols-3">
                            {primeApi.primeDeals.map(deal => 
                            <div className="m-3 ">
                                <img className="w-100 rounded" src={deal.image_url} />
                                <h1 className="mt-2 mb-2">{deal.style}</h1>
                                <h1 className="text-xs mb-2">By {deal.brand}</h1>
                                <div className="flex justify-between items-center mb-2 mr-6 md:mr-0">
                                    <h1 className="font-medium">RS {deal.price}/-</h1>
                                    <div className="flex items-center gap-2 text-white bg-blue-500 px-3 rounded">
                                        <button>{deal.rating}</button>
                                        <FaStar />
                                    </div>
                                </div>
                            </div>)}
                        </div>
                    case 'IN_PROGRESS':
                        return <div>
                                    <ThreeDots
                                    visible={true}
                                    height="80"
                                    width="80"
                                    color="blue"
                                    radius="9"
                                    ariaLabel="three-dots-loading"
                                    wrapperStyle={{}}
                                    wrapperClass=""
                                    />
                                </div>
                    case 'FAILURE':
                        return <div className="mb-5 flex justify-center">
                            <img className="w-full md:w-full" src="https://assets.ccbp.in/frontend/react-js/exclusive-deals-banner-img.png" />
                        </div>
                    default:
                        return null
                }
            })()}
        </div>
    )
}

export default PrimeDealsSection;