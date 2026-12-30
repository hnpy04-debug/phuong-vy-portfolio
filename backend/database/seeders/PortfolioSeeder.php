<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use App\Models\Profile;
use App\Models\Skill;
use App\Models\Project;

class PortfolioSeeder extends Seeder {
    public function run(): void {
        Profile::query()->delete();
        Skill::query()->delete();
        Project::query()->delete();

        Profile::create([
            'name' => 'Hoàng Ngọc Phương Vy',
            'short_name' => 'Phương Vy',
            'role' => 'Tốt nghiệp Aptech · Intern / Fresher Fullstack (.NET + React) & Backend',
            'tagline' => 'KIẾN TẠO CÔNG NGHỆ • KẾT NỐI TƯƠNG LAI',
            'intro' => 'Tốt nghiệp lập trình tại Aptech với kinh nghiệm xây dựng các đồ án Fullstack thực tế (.NET, React, TypeScript, Java, Laravel) và triển khai lên Cloud (Render, Vercel, Neon PostgreSQL).',
            'email' => 'vyhnp08@gmail.com',
            'github' => 'https://github.com/hnpy04-debug',
            'linkedin' => null,
            'cv_url' => '/files/Hoang-Ngoc-Phuong-Vy-CV.pdf',
        ]);

        $skills = [
            ['name' => 'Backend & Frameworks', 'category' => 'Backend', 'items' => ['C#', 'ASP.NET Core 10', 'EF Core', 'JWT/RBAC', 'Java 17', 'Hibernate 6.5', 'Laravel'], 'sort_order' => 1],
            ['name' => 'Frontend Development', 'category' => 'Frontend', 'items' => ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'JavaScript'], 'sort_order' => 2],
            ['name' => 'Database, Cloud & Tools', 'category' => 'Tools', 'items' => ['PostgreSQL (Neon)', 'MySQL', 'SQL Server', 'Docker', 'Vercel', 'Render', 'Git'], 'sort_order' => 3],
        ];
        foreach ($skills as $skill) Skill::create($skill);

        $projects = [
            [
                'title' => 'LogiWare v6 Pro — Trạm Giữ Hộ Bưu Kiện & Giao Tận Cửa',
                'category' => 'ASP.NET CORE 10 • REACT',
                'description' => 'Hệ thống quản lý bưu kiện đa vai trò (Admin, Staff, Customer) triển khai thực tế trên Vercel, Render và Neon PostgreSQL.',
                'stack' => ['ASP.NET Core 10', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
                'demo_url' => 'https://logiware-parcel-hub.vercel.app',
                'source_url' => 'https://github.com/hnpy04-debug/logiware-parcel-hub',
                'featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'EasyBank — Hệ thống Online Banking',
                'category' => 'ASP.NET CORE MVC',
                'description' => 'Ứng dụng ngân hàng trực tuyến bằng ASP.NET Core MVC & MySQL gồm chuyển khoản, tiết kiệm, vay vốn, sổ séc OTP và Admin Dashboard.',
                'stack' => ['ASP.NET Core MVC', '.NET 10', 'EF Core', 'MySQL', 'BCrypt', 'MailKit'],
                'featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'ABC HelpDesk — Hệ thống Hỗ trợ Trực tuyến',
                'category' => 'JAVA WEB / HIBERNATE',
                'description' => 'Ứng dụng quản lý yêu cầu hỗ trợ nội bộ bằng Java 17, Jakarta Servlet/JSP và Hibernate 6.5 với phân quyền 3 vai trò.',
                'stack' => ['Java 17', 'Servlet/JSP', 'Hibernate 6.5', 'MySQL', 'Tomcat 10.1'],
                'featured' => true,
                'sort_order' => 3,
            ],
        ];
        foreach ($projects as $project) Project::create($project);
    }
}
