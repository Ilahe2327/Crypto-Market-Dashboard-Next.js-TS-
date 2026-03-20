'use client'
import api from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Coin {
  id: string
  name: string
  symbol: string
  current_price: number
  price_change_percentage_24h: number
  image: string
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[] | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    const getCoins = async () => {
      try {
        const { data } = await api.get('/coins/markets?vs_currency=usd&per_page=20')
        setCoins(data)
      }
      catch (err: any) {
        setError(err.message)
        console.log(err.message)
      }
      finally {
        setLoading(false)
      }
    }
    getCoins()
  }, [])
  return (
    <div>
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold mb-6" >Kripto Bazar</h1>
        {
          loading ? <p>Loading...</p> : <p></p>
        }
        {
          error ? <p>{error}</p> : ''
        }
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          {
            coins && coins.map((coin) => (
              <Link href={`/coins/${coin.id}`} key={coin.id}>
                <div key={coin.id} className="flex items-center justify-between p-4 border-b border-gray-700 hover:bg-gray-700 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <img src={coin.image} width={32} height={32} alt={coin.name} />
                    <span className="font-medium">{coin.name}</span>
                    <span className="text-gray-400 text-sm uppercase">{coin.symbol}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">${coin.current_price.toLocaleString()}</span>
                    <span className={`text-gray-400 text-sm uppercase ${coin.price_change_percentage_24h > 0 ? 'text-green-500' : 'text-red-500'
                      }`}>{coin.price_change_percentage_24h?.toFixed(2)}</span>
                  </div>
                </div>
              </Link>
            ))
          }
        </div>
      </div>
    </div>
  );
}
