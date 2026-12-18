<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class GithubCache extends Model
{
    protected $connection = 'mongodb';
    protected $table = 'github_cache';

    protected $fillable = [
        'username',
        'user',
        'repos',
        'fetched_at',
    ];
}
