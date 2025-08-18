<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        dd('ok');
        return response()->json([
            'data' => [
                [
                    'id' => 1,
                    'title' => 'Laravel for Beginners',
                    'description' => 'A comprehensive guide to getting started with Laravel.',
                    'url' => 'https://example.com/video1.mp4',
                ],
                [
                    'id' => 2,
                    'title' => 'Vue.js Crash Course',
                    'description' => 'Learn the basics of Vue.js in this fast-paced tutorial.',
                    'url' => 'https://example.com/video2.mp4',
                ],
                [
                    'id' => 3,
                    'title' => 'Building a SPA with Inertia.js',
                    'description' => 'Discover how to build modern single-page applications.',
                    'url' => 'https://example.com/video3.mp4',
                ],
            ]
        ]);
    }

    public function list(Request $request)
    {
        return response()->json([
            'data' => [
                [
                    'id' => 1,
                    'title' => 'Laravel for Beginners',
                    'description' => 'A comprehensive guide to getting started with Laravel.',
                    'url' => 'https://example.com/video1.mp4',
                ],
                [
                    'id' => 2,
                    'title' => 'Vue.js Crash Course',
                    'description' => 'Learn the basics of Vue.js in this fast-paced tutorial.',
                    'url' => 'https://example.com/video2.mp4',
                ],
                [
                    'id' => 3,
                    'title' => 'Building a SPA with Inertia.js',
                    'description' => 'Discover how to build modern single-page applications.',
                    'url' => 'https://example.com/video3.mp4',
                ],
            ]
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
