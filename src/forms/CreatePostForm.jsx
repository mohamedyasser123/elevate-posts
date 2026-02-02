import React, { use } from 'react'
import { api } from '../services/api';
import { data } from 'react-router-dom';

import { showError, showSuccess } from '../utils/toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createPostSchema } from '../lip/validation';
import MainLayout from '../components/layout/MainLayout';
import { FiEdit3 } from 'react-icons/fi';

const CreatePostForm = () => {
    const {
        register, handleSubmit, formState: { errors, isSubmitting }, reset
    } = useForm({
        resolver: zodResolver(createPostSchema),
    });
    const onSubmit = async (formData) => {
        try {
            await api.post("/posts", formData);
            showSuccess("Post Created Successfully");
            reset();
        } catch (err) {
            showError("Failed to create");
        }
    }
    return (
        <MainLayout>
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-lg border p-4 space-y-10"
            >
                <h2 className="font-semibold text-xl flex items-center gap-2">
    <FiEdit3 className="text-blue-600" />
    <span>Create New Post</span>
</h2>


                <div>
                    <input
                        {...register("title")}
                        placeholder="Post title"
                        className="w-full border rounded px-3 py-2"
                    />
                    {errors.title && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.title.message}
                        </p>
                    )}
                </div>


                <div>
                    <textarea
                        {...register("body")}
                        placeholder="Post body"
                        rows={4}
                        className="w-full border rounded px-3 py-2"
                    />
                    {errors.body && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.body.message}
                        </p>
                    )}
                </div>
                <div>
                    <select
                        {...register("author")}
                        className="w-full border rounded px-3 py-2 bg-white"
                    >
                        <option value="">Select Author</option>
                        <option value="1">Author One</option>
                        <option value="2">Author Two</option>
                    </select>

                    {errors.author && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.author.message}
                        </p>
                    )}
                </div>


                <div className="flex justify-end"> {/* الأب هنا بيزقه لليمين */}
                    <button
                        disabled={isSubmitting}
                        className="bg-black text-white px-20 py-2 text-lg font-small rounded-md disabled:opacity-50 hover:bg-gray-800 transition-colors"
                    >
                        {isSubmitting ? "Creating..." : "Create Post"}
                    </button>
                </div>
            </form>
            </div>
            </div>
        </MainLayout>
    )
}

export default CreatePostForm;