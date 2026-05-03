<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;

class PostPolicy
{
    // Cek apakah user boleh update post
    public function update(User $user, Post $post): bool
    {
        return $user->id === $post->user_id;
    }

    // Cek apakah user boleh hapus post
    public function delete(User $user, Post $post): bool
    {
        return $user->id === $post->user_id;
    }
}