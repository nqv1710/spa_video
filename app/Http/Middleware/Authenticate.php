<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     */
    protected function redirectTo(Request $request): ?string
    {
        // If the request expects a JSON response, return null to prevent redirection.
        // This will allow the framework to send a 401 Unauthorized response.
        if ($request->expectsJson()) {
            return null;
        }

        // For all other requests, redirect to the login route.
        return route('login');
    }
}
