'use client'
import api from '@/lib/api'
import axios from 'axios'
// import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface BitCoinProps {
    params: Promise<{ id: string }>

}
const BitCoinPage = ({ params }: BitCoinProps) => {
    // const params = useParams() //en rahat yol 'use client ile isleyir
    // const { id } = await (params) //async ile isleyir 
    const { id } = React.use(params) //Promise ile
    const [coin, setCoin] = useState<any>(null)
    const [chartData, setChartData] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [days, setDays] = useState(7)
    useEffect(() => {
        const getData = async () => {
            setLoading(true)
            try {
                const { data } = await api.get(`/coins/${id}`)
                setCoin(data)
                const { data: chart } = await axios.get(`/api/market_chart/${id}?days=${days}`)//CORS xetasi icin
                const formatted = chart.prices.map((item: number[]) => ({
                    date: new Date(item[0]).toLocaleDateString(),
                    price: item[1].toFixed(2)
                })
                )
                setChartData(formatted)
                console.log(chart)
            }
            catch (err: any) {
                setError(err.message)
                console.log(err.message)
            }
            finally {
                setLoading(false)
            }
        }
        getData()
    }, [id, days])

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className='m-2 mb-10'>
                {coin && (
                    <div>
                        <div>
                            <img src={coin.image?.large} width={64} />
                            <h1 className="text-3xl font-bold">{coin.name}</h1>
                            <p>${coin.market_data?.current_price?.usd?.toLocaleString()}</p>
                        </div>
                    </div>
                )
                }
            </div>
            {
                loading ? <p>Loading...</p> : <p></p>
            }
            {
                error ? <p>{error}</p> : ''
            }
            {chartData.length > 0 && (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="price" stroke="#10b981" dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            )}
            <div className="flex gap-2 mt-4 justify-self-end">
                <button
                    onClick={() => setDays(7)}
                    className={`px-4 py-2 rounded-lg ${days === 7 ? 'bg-green-500' : 'bg-gray-700'}`}
                >
                    7 gün
                </button>
                <button
                    onClick={() => setDays(30)}
                    className={`px-4 py-2 rounded-lg ${days === 30 ? 'bg-green-500' : 'bg-gray-700'}`}
                >
                    30 gün
                </button>
            </div>
        </div>
    )
}

export default BitCoinPage