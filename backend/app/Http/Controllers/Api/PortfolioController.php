<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Http\JsonResponse;
class PortfolioController extends Controller {
    public function index(): JsonResponse {
        return response()->json([
            'success' => true,
            'profile' => Profile::query()->first(),
            'skills' => Skill::query()->orderBy('sort_order')->get(),
            'projects' => Project::query()->orderBy('sort_order')->get(),
        ]);
    }
    public function projects(): JsonResponse {
        return response()->json(['success' => true, 'data' => Project::query()->orderBy('sort_order')->get()]);
    }
    public function skills(): JsonResponse {
        return response()->json(['success' => true, 'data' => Skill::query()->orderBy('sort_order')->get()]);
    }
}
