<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Profile extends Model {
    protected $fillable = ['name','short_name','role','tagline','intro','email','github','linkedin','cv_url'];
}
