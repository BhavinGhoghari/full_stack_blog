<?php

namespace App\Http\Controllers;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BlogController extends Controller
{
    //this methos will display all blog
    public function index()
    {
        $blog = Blog::latest()->get();
        // call image from the backend to frontend
        $blog->map(function ($blog) {
            $blog->image_url = $blog->image
                ? asset('storage/' . $blog->image)
                : null;
            return $blog;
        });
        return response()->json([
            'status' => 'success',
            'message' => 'Blogs retrieved successfully',
            'data' => $blog,
        ]);

    }

    // ths method will show a single blog post
    public function show($id)
    {
        $blog = Blog::find($id);
        // call image from the backend to frontend
        $blog->image_url = $blog->image
            ? asset('storage/' . $blog->image)
            : null;

        return response()->json([
            'status' => 'success',
            'message' => 'Blog retrieved successfully',
            'data' => $blog,
        ]);
    }

    // this method store a new blog post
    public function store(Request $request)
    {
        Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif',
            'author' => 'required|string|max:100',
        ])->validate();

        try {
            $blog = new Blog();
            $blog->title = $request->title;
            $blog->content = $request->content;
            $blog->author = $request->author;
            $blog->image = $request->image ? $request->file('image')->store('images', 'public') : null;


            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('images', 'public');
                $blog->image = $imagePath;
            }

            $blog->save();

            return response()->json(['message' => 'Blog post created successfully!', 'blog' => $blog], 201);
        } catch (\Exception $e) {
            // return response()->json(['message' => 'Failed to create blog post.', 'error' => $e->getMessage()]);
            dd($e->getMessage());
        }
    }

    // this method will update an existing blog post
    public function update($id, Request $request)
    {
        $blog = Blog::findOrFail($id);
        // if the blog post is not found, return a 404 response
        if ($blog === null) {
            return response()->json([
                'status' => 'false',
                'message' => 'Blog post not found'
            ], 404);
        }

        $validate = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif',
            'author' => 'required|string|max:100',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 'false',
                'message' => 'Validation failed',
                'errors' => $validate->errors()
            ], 422);
        }

        try {
            $blog->title = $request->title;
            $blog->content = $request->content;
            $blog->author = $request->author;
            $blog->image = $request->image ? $request->file('image')->store('images', 'public') : null;


            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('images', 'public');
                $blog->image = $imagePath;
            }

            $blog->save();

            return response()->json(['message' => 'Blog post Updated successfully!', 'blog' => $blog], 201);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Failed to Update blog post.', 'error' => $e->getMessage()]);
            // dd($e->getMessage());
        }

    }

    // this method will delete a blog post
    public function destroy($id)
    {
        $blog = Blog::find($id);

        if (!$blog) {
            return response()->json(['message' => 'Blog not found'], 404);
        }

        $blog->delete();

        return response()->json(['message' => 'Blog deleted successfully']);
    }

}