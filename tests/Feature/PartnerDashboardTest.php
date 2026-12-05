<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PartnerDashboardTest extends TestCase
{
    public function test_partner_dashboard_loads()
    {
        $user = \App\Models\User::where('email', 'partner@pantaigo.id')->first();
        if (!$user) {
            $this->markTestSkipped('User not found.');
        }

        $response = $this->actingAs($user)->get('/partner');

        $response->assertStatus(200);
    }
}
