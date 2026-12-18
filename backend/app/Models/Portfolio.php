<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Portfolio extends Model
{
    protected $connection = 'mongodb';
    protected $table = 'portfolios';

    protected $fillable = [
        'slug',
        'name',
        'title',
        'tagline',
        'location',
        'email',
        'phone',
        'github_username',
        'website',
        'bio',
        'avatar_url',
        'wallpaper',
        'accent_color',
        'dark_mode',
        'skills',
        'experience',
        'education',
        'resume_projects',
    ];
}
