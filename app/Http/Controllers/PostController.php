<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Http\Requests\PostRequest;
use App\Http\Resources\PostResource;
use App\Http\Resources\PostCollection;
use Illuminate\Http\Request;

class PostController extends Controller
{
    // Ambil semua post dengan pagination + search
    public function index(Request $request)
    {
        $query = $request->user()->posts()->with('user')->latest();

        // Fitur search
        if ($request->has('search') && $request->search !== '') {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('body', 'like', '%' . $request->search . '%');
            });
        }

        $posts = $query->paginate(5);

        return response()->json([
            'success' => true,
            'data'    => PostResource::collection($posts),
            'meta'    => [
                'total'        => $posts->total(),
                'per_page'     => $posts->perPage(),
                'current_page' => $posts->currentPage(),
                'last_page'    => $posts->lastPage(),
            ],
        ]);
    }

    // Buat post baru
    public function store(PostRequest $request)
    {
        $post = $request->user()->posts()->create([
            'title' => $request->title,
            'body'  => $request->body,
        ]);

        $post->load('user');

        return response()->json([
            'success' => true,
            'message' => 'Post berhasil dibuat',
            'data'    => new PostResource($post),
        ], 201);
    }

    // Ambil 1 post
    public function show(Post $post)
    {
        $post->load('user');

        return response()->json([
            'success' => true,
            'data'    => new PostResource($post),
        ]);
    }

    // Update post — cek dulu apakah milik user ini
    // Update post — cek dulu apakah milik user ini
    public function update(PostRequest $request, Post $post)
    {
        // Cek manual apakah post milik user yang login
        if ($request->user()->id !== $post->user_id) {
            return response()->json([
                'success' => false,
                'message' => 'Kamu tidak berhak mengubah post ini',
            ], 403);
        }

        $post->update([
            'title' => $request->title,
            'body'  => $request->body,
        ]);

        $post->load('user');

        return response()->json([
            'success' => true,
            'message' => 'Post berhasil diupdate',
            'data'    => new PostResource($post),
        ]);
    }

    // Hapus post — cek dulu apakah milik user ini
    public function destroy(Request $request, Post $post)
    {
        // Cek manual apakah post milik user yang login
        if ($request->user()->id !== $post->user_id) {
            return response()->json([
                'success' => false,
                'message' => 'Kamu tidak berhak menghapus post ini',
            ], 403);
        }

        $post->delete();

        return response()->json([
            'success' => true,
            'message' => 'Post berhasil dihapus',
        ]);
    }
}