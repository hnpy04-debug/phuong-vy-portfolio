<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class CvDeliveryMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $recipientName,
        public ?string $company,
        public string $downloadUrl,
        public string $cvAbsolutePath
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '[Hoàng Ngọc Phương Vy] Liên kết tải CV PDF của bạn',
        );
    }

    public function content(): Content
    {
        $name = e($this->recipientName);
        $url = e($this->downloadUrl);

        $html = <<<HTML
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
</head>
<body style="margin:0;padding:24px;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111827;">
  <div style="max-width:560px;margin:0 auto;">
    <p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#6b7280;">
      HOÀNG NGỌC PHƯƠNG VY
    </p>
    <h1 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827;line-height:1.35;">
      Liên kết tải CV PDF đã sẵn sàng
    </h1>
    <p style="margin:0 0 22px;font-size:14px;line-height:1.65;color:#374151;">
      Chào {$name}, cảm ơn bạn đã quan tâm. Vui lòng dùng liên kết riêng tư bên dưới để tải CV PDF (hiệu lực trong 24 giờ).
    </p>
    <p style="margin:0 0 24px;">
      <a href="{$url}" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#0284c7;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">
        Tải CV PDF ngay
      </a>
    </p>
    <p style="margin:0;font-size:12.5px;line-height:1.6;color:#6b7280;">
      Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.
    </p>
  </div>
</body>
</html>
HTML;

        return new Content(
            htmlString: $html,
        );
    }

    public function attachments(): array
    {
        if (!is_file($this->cvAbsolutePath)) {
            return [];
        }

        return [
            Attachment::fromPath($this->cvAbsolutePath)
                ->as('Hoang-Ngoc-Phuong-Vy-CV.pdf')
                ->withMime('application/pdf'),
        ];
    }
}
