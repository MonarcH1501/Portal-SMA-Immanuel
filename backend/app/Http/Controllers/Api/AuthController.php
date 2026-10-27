<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    /**
     * Handle user login with role authorization
     */
    public function login(Request $request): JsonResponse
    {
        $loginId = strtolower(trim($request->input('email') ?? $request->input('username') ?? $request->input('login') ?? ''));
        $password = (string)$request->input('password');

        if (empty($loginId) || empty($password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Silakan masukkan identitas pengguna dan kata sandi.',
            ], 422);
        }

        // 1. Direct email match
        $user = User::whereRaw('LOWER(email) = ?', [$loginId])->first();

        // 2. Student username or email prefix without domain (e.g. agitha.001)
        if (!$user && !str_contains($loginId, '@')) {
            $user = User::whereRaw('LOWER(email) = ?', [$loginId . '@ski.sch.id'])
                ->orWhereRaw('LOWER(email) = ?', [$loginId . '@siswa.ski.sch.id'])
                ->first();
        }

        // 3. NIS match (e.g. 26-6223 or 266223)
        if (!$user) {
            $user = User::where('nip', $loginId)
                ->orWhere('nip', preg_replace('/^(\d{2})(\d{4})$/', '$1-$2', $loginId))
                ->first();
        }

        // 4. Name match fallback for students (e.g. agitha_barbara or Agitha Barbara)
        if (!$user) {
            $normName = strtolower(trim(preg_replace('/[_\s]+/', ' ', $loginId)));
            $user = User::where('role', 'siswa')
                ->whereRaw('LOWER(name) = ?', [$normName])
                ->first();
        }

        if (!$user || !Hash::check($password, $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Email/Username atau kata sandi tidak valid. Silakan periksa kembali.',
            ], 401);
        }

        // Generate token session
        $token = 'ski_' . Str::random(48);

        $isDefaultPassword = Hash::check('Qwerty123', $user->password) 
            || Hash::check('password', $user->password)
            || ($user->role === 'siswa' && !empty($user->nip) && Hash::check($user->nip, $user->password));

        return response()->json([
            'status' => 'success',
            'message' => 'Selamat datang di Portal SKI, ' . $user->name . '!',
            'data' => [
                'token' => $token,
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'nip' => $user->nip,
                    'class_id' => $user->class_id,
                    'student_id' => $user->student_id,
                    'is_default_password' => $isDefaultPassword,
                ],
            ],
        ]);
    }

    /**
     * Get authenticated user profile
     */
    public function me(Request $request): JsonResponse
    {
        $userId = $request->header('X-User-Id') ?? $request->query('user_id');
        $user = $userId ? User::find($userId) : User::first();

        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Pengguna tidak ditemukan',
            ], 404);
        }

        $isDefaultPassword = Hash::check('Qwerty123', $user->password) 
            || Hash::check('password', $user->password)
            || ($user->role === 'siswa' && !empty($user->nip) && Hash::check($user->nip, $user->password));

        return response()->json([
            'status' => 'success',
            'data' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'nip' => $user->nip,
                'class_id' => $user->class_id,
                'student_id' => $user->student_id,
                'is_default_password' => $isDefaultPassword,
            ],
        ]);
    }

    /**
     * Change current user's password
     */
    public function changePassword(Request $request): JsonResponse
    {
        $userId = $request->header('X-User-Id') ?? $request->input('user_id');
        $user = $userId ? User::find($userId) : null;

        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Sesi tidak valid atau pengguna tidak ditemukan.',
            ], 401);
        }

        $validated = $request->validate([
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:6|confirmed',
        ], [
            'current_password.required' => 'Kata sandi saat ini wajib diisi.',
            'new_password.required' => 'Kata sandi baru wajib diisi.',
            'new_password.min' => 'Kata sandi baru minimal 6 karakter.',
            'new_password.confirmed' => 'Konfirmasi kata sandi baru tidak cocok.',
        ]);

        if (!Hash::check($validated['current_password'], $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Kata sandi saat ini salah.',
            ], 422);
        }

        $user->password = $validated['new_password'];
        $user->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Kata sandi berhasil diperbarui.',
            'data' => [
                'is_default_password' => false,
            ],
        ]);
    }
}
