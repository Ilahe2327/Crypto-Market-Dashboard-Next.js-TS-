import { NextRequest, NextResponse } from 'next/server'
import api from '@/lib/api'

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const days = request.nextUrl.searchParams.get('days') || '7'
    try {
        const { data } = await api.get(
            `/coins/${id}/market_chart?vs_currency=usd&days=${days}`
        )
        return NextResponse.json(data)
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 })
    }
}