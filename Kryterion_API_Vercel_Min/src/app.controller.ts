import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {

  @Get('health')
  health() {
    return { ok: true, ts: new Date().toISOString() };
  }

  @Get('rounds/current')
  currentRound() {
    // Stub data so the mobile app can render
    return {
      code: 'BASKET-A-2025',
      name: 'K-Labs Basket A',
      targetAmount: 100000000,   // ₦100m
      minAmount: 50000000,       // ₦50m
      status: 'OPEN',
      instrument: { cap: 2500000000, discount: 0.20 },
      openAt: '2025-09-25',
      closeAt: '2025-09-28',
      documents: [
        { title: 'Invitation Pack', url: 'https://example.com/invitation.pdf', type: 'INVITATION' },
        { title: 'Studio SAFE', url: 'https://example.com/safe.pdf', type: 'SAFE' }
      ]
    };
  }

  @Get('commitments/me')
  myCommitments() {
    // Empty list to start with
    return [];
  }

  @Post('commitments')
  createCommitment(@Body() body: any) {
    const amount = Number(body?.amount ?? 0);
    return {
      id: 'stub-' + Math.random().toString(36).slice(2),
      roundId: body?.roundId ?? 'BASKET-A-2025',
      amount,
      status: 'SOFT'
    };
  }
}
