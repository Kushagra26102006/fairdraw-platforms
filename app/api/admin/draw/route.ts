import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const url = new URL(request.url)
    const isSimulation = url.searchParams.get('simulate') === 'true'

    // 1. Authenticate and enforce Admin bounds
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) return NextResponse.json({ error: 'Unauthorized Profile' }, { status: 401 })

    const { data: profile } = await supabase.from('users').select('is_admin').eq('id', user.id).single()
    if (!profile?.is_admin) return NextResponse.json({ error: 'Forbidden. High-Level Clearance Required.' }, { status: 403 })

    // 2. Fetch Active Jackpot
    const { data: jackpotRow } = await supabase.from('jackpot').select('*').limit(1).single()
    const currentJackpot = jackpotRow ? Number(jackpotRow.amount) : 0

    // 3. Generate 5 unique random numbers uniquely bounded
    const drawNumbers = new Set<number>()
    while (drawNumbers.size < 5) {
      drawNumbers.add(Math.floor(Math.random() * 45) + 1)
    }
    const numbersArray = Array.from(drawNumbers)

    // 4. Fetch Eligible Users Logically
    const { data: activeUsers, error: usersError } = await supabase.from('users').select('id')
      .eq('subscription_status', 'active')

    if (!activeUsers || usersError) return NextResponse.json({ error: 'Failed mapping subscription users internally.' }, { status: 500 })

    // Simulate revenue mapping: Active users x $10/mo, distributing physically safely 80% to prize matrices 
    const newPoolContribution = activeUsers.length * 10 * 0.8
    const totalPrizePool = currentJackpot + newPoolContribution
    
    // Explicit PRD Constraints internally
    const pool5 = totalPrizePool * 0.40
    const pool4 = totalPrizePool * 0.35
    const pool3 = totalPrizePool * 0.25

    const newWinners: Record<string, unknown>[] = []

    // 5. Aggregate computational bounds globally resolving matching explicitly mapped logic 
    for (const activeUser of activeUsers) {
      const { data: userScores } = await supabase.from('scores')
        .select('score').eq('user_id', activeUser.id).order('date', { ascending: false }).limit(5)

      if (userScores && userScores.length === 5) {
        const userScoreSet = new Set(userScores.map((s) => s.score))
        let matchCount = 0
        userScoreSet.forEach((s) => {
          if (drawNumbers.has(s)) matchCount++
        })

        if (matchCount >= 3) {
          newWinners.push({
            user_id: activeUser.id,
            match_type: matchCount.toString(),
            status: 'pending',
            prize_amount: 0 // Will map exact calculations next step
          })
        }
      }
    }

    // 6. Split Prizes Structurally Equivalently
    const winners5 = newWinners.filter(w => w.match_type === '5')
    const winners4 = newWinners.filter(w => w.match_type === '4')
    const winners3 = newWinners.filter(w => w.match_type === '3')

    const payout5 = winners5.length > 0 ? (pool5 / winners5.length) : 0
    const payout4 = winners4.length > 0 ? (pool4 / winners4.length) : 0
    const payout3 = winners3.length > 0 ? (pool3 / winners3.length) : 0

    newWinners.forEach(w => {
       if (w.match_type === '5') w.prize_amount = payout5
       if (w.match_type === '4') w.prize_amount = payout4
       if (w.match_type === '3') w.prize_amount = payout3
    })

    // 7. Jackpot Architecture Rollover 
    let rolloverAmount = 0
    if (winners5.length === 0) rolloverAmount += pool5
    if (winners4.length === 0) rolloverAmount += pool4
    if (winners3.length === 0) rolloverAmount += pool3

    // 8. DB Execution Block (Simulated vs Real)
    let drawId = 'simulated_draw_' + Date.now()
    
    if (!isSimulation) {
      // Execute Structural Write correctly locally optimally
      const { data: drawData } = await supabase.from('draws').insert({ numbers: numbersArray }).select('id').single()
      drawId = drawData?.id as string

      // Attach UUID explicitly effectively
      newWinners.forEach(w => w.draw_id = drawId)

      if (newWinners.length > 0) {
        await supabase.from('winners').insert(newWinners)
      }

      if (jackpotRow) {
        await supabase.from('jackpot').update({ amount: rolloverAmount, updated_at: new Date().toISOString() }).eq('id', jackpotRow.id)
      } else {
        await supabase.from('jackpot').insert({ amount: rolloverAmount })
      }
    } else {
      newWinners.forEach(w => w.draw_id = drawId)
    }

    return NextResponse.json({ 
      success: true,
      simulated: isSimulation,
      draw: { id: drawId, numbers: numbersArray }, 
      winnerCount: newWinners.length, 
      metrics: {
        totalPool: totalPrizePool,
        distributions: { pool5, pool4, pool3 },
        payoutsPerWinner: { payout5, payout4, payout3 },
        jackpotRolloverForNextMonth: rolloverAmount
      },
      winners: newWinners
    }, { status: 201 })

  } catch (err: unknown) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
