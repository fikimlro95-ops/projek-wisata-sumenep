<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Http\Request;

class TestPartnerLogin extends Command
{
    protected $signature = 'test:partner-login';
    protected $description = 'Test the partner login redirection and dashboard render';

    public function handle()
    {
        $user = \App\Models\User::where('email', 'partner@pantaigo.id')->first();
        if (!$user) {
            $this->error('User not found.');
            return;
        }

        $this->info("User ID: " . $user->id);
        
        try {
            $target = new \App\Http\Controllers\PartnerController();
            $request = Request::create('/partner', 'GET');
            $request->setUserResolver(function() use ($user) { return $user; });
            app()->instance('request', $request);

            $response = $target->index($request);
            $this->info("Success! Type: " . get_class($response));
        } catch (\Throwable $e) {
            $this->error("Error: " . $e->getMessage());
            $this->error("Trace: " . $e->getTraceAsString());
        }
    }
}
