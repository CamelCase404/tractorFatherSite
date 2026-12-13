export interface RentRequest {
  tractorId: string | null
  name: string
  phone: string
}

/**
 * ЗАГЛУШКА. Когда появится бэкенд, замени тело функции на:
 *
 *   const res = await fetch('/api/rent-requests', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(req),
 *   })
 *   if (!res.ok) throw new Error('Не удалось отправить заявку')
 *
 * Бэкенд сам перешлёт заявку куда нужно: звоночек/СМС менеджеру
 * или сообщение в Max / Telegram боту диспетчера.
 */
export async function submitRentRequest(req: RentRequest): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 700))
  console.info('[rent-request]', req)
}
