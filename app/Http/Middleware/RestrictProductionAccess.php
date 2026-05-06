<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RestrictProductionAccess
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (app()->environment('production')) {
            $allowedRouteNames = [
                'waitlist.referral',
                'waitlist.join',
                'waitlist.status',
                'waitlist.count',
            ];

            $allowedPaths = [
                '/',
                'up',
            ];

            // Allow root and health check
            if ($request->is($allowedPaths)) {
                return $next($request);
            }

            // Allow if route name is in allowed list or contains 'waitlist'
            $routeName = $request->route()?->getName();
            if ($routeName && (in_array($routeName, $allowedRouteNames) || str_contains($routeName, 'waitlist'))) {
                return $next($request);
            }

            // Manual check for referral path
            if (preg_match('/^wl\/[a-zA-Z0-9]+$/', $request->path())) {
                 return $next($request);
            }

            // Redirect everything else to landing page
            return redirect('/');
        }

        return $next($request);
    }
}
