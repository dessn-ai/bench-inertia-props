<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('dashboard', [
            'stats' => $this->stats(),
            'connectors' => $this->connectors(),
        ]);
    }

    public function integrations(): Response
    {
        return Inertia::render('integrations/index', $this->integrationProps());
    }

    /** @return array{revenue: array{thisMonth: int, lastMonth: int}, orders: int} */
    private function stats(): array
    {
        return ['revenue' => ['thisMonth' => 0, 'lastMonth' => 0], 'orders' => 0];
    }

    /** @return list<array{id: int, name: string, status: string}> */
    private function connectors(): array
    {
        return [];
    }

    /** @return array{connectors: list<array{id: int, name: string, provider: string, lastSyncedAt: ?string}>, canConnect: bool} */
    private function integrationProps(): array
    {
        return ['connectors' => [], 'canConnect' => true];
    }
}
