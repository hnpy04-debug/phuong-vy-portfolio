<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Project extends Model {
    protected $fillable = ['title','category','description','stack','demo_url','source_url','image_url','featured','sort_order'];
    protected $casts = ['stack' => 'array', 'featured' => 'boolean'];
}
