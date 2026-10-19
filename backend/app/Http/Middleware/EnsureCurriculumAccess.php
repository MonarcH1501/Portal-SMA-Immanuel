<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureCurriculumAccess
{
    /**
     * Handle an incoming request.
     * Denies Waka Kesiswaan from accessing curriculum features.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $role = $request->header('X-User-Role');
        $userId = $request->header('X-User-Id');
        if ($userId) {
            $user = \App\Models\User::find($userId);
            if ($user && in_array($user->role, ['waka_kesiswaan', 'guru_piket', 'sekretaris'])) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Akses Ditolak: Fitur kurikulum tidak dapat diakses oleh role ' . $user->role . '.',
                ], 403);
            }
        }

        if (in_array($role, ['waka_kesiswaan', 'guru_piket', 'sekretaris'])) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses Ditolak: Fitur kurikulum tidak dapat diakses oleh role ' . $role . '.',
            ], 403);
        }

        return $next($request);
    }
}
