<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\CvDeliveryMail;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class CvRequestController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:180'],
            'company' => ['nullable', 'string', 'max:120'],
        ]);

        $company = $validated['company'] ?? null;
        $subject = '[Yêu cầu CV PDF] ' . $validated['name'] . ($company ? ' · ' . $company : '');
        $message = "Người nhận: {$validated['name']}\nEmail: {$validated['email']}\nCông ty: " . ($company ?: 'Không cung cấp') . "\nHành động: Yêu cầu nhận liên kết tải CV PDF (hiệu lực 24 giờ).";

        ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => mb_substr($subject, 0, 180),
            'message' => $message,
        ]);

        $cvPath = storage_path('app/cv/Hoang-Ngoc-Phuong-Vy-CV.pdf');
        $signedDownloadUrl = URL::temporarySignedRoute(
            'cv.download',
            now()->addHours(24),
            ['email' => $validated['email']]
        );

        $emailed = false;
        if (config('mail.default') === 'smtp' && config('mail.mailers.smtp.username') && is_file($cvPath)) {
            try {
                Mail::to($validated['email'])->send(
                    new CvDeliveryMail($validated['name'], $company, $signedDownloadUrl, $cvPath)
                );
                $emailed = true;
            } catch (\Throwable $e) {
                Log::warning('CV email delivery failed: ' . $e->getMessage());
            }
        }

        return response()->json([
            'success' => true,
            'emailed' => $emailed,
            'download_url' => $signedDownloadUrl,
            'message' => $emailed
                ? 'Đã gửi liên kết tải CV PDF (hiệu lực 24 giờ) tới Gmail của bạn!'
                : 'Đã ghi nhận yêu cầu! File CV PDF đang được tải xuống ngay (bật SMTP trong backend/.env để gửi email kèm nút tải 24 giờ tới người nhận).',
        ], 201);
    }

    public function download(Request $request): BinaryFileResponse
    {
        if (!$request->hasValidSignature()) {
            abort(403, 'Liên kết tải CV đã hết hạn hoặc không hợp lệ.');
        }

        $cvPath = storage_path('app/cv/Hoang-Ngoc-Phuong-Vy-CV.pdf');
        if (!is_file($cvPath)) {
            abort(404, 'Không tìm thấy file CV.');
        }

        return response()->download($cvPath, 'Hoang-Ngoc-Phuong-Vy-CV.pdf', [
            'Content-Type' => 'application/pdf',
        ]);
    }
}
