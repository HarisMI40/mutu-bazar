'use client'
import React, { useActionState } from 'react'
import Form from "next/form";

interface initialState {
  message : string
}

interface props {
  createProduct: (initialState: initialState, formData: FormData) => Promise<{ message: string; }>
}

const FormPost = ({ createProduct }: props) => {
  const initialState = {
    message: '',
  }

  const [state, formAction, pending] = useActionState(createProduct, initialState)



  return (
    <Form action={formAction} className="space-y-6">

      {state?.message && (
        <div className='bg-blue-400'>{state.message}</div>
      )}
      
      <div>
        <label htmlFor="title" className="block text-lg mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your post name"
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="price" className="block text-lg mb-2">
          Price
        </label>
        <input
          type="number"
          id="price"
          name="price"
          placeholder="Enter your post price"
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>
      <div>
        <label htmlFor="content" className="block text-lg mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Write your post description here..."
          rows={6}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-lg mb-2">
          category
        </label>
        <input
          type="text"
          id="category"
          name="category"
          placeholder="Enter your post category"
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <div>
        <label htmlFor="image" className="block text-lg mb-2">
          image
        </label>
        <input
          type="text"
          id="image"
          name="image"
          placeholder="Enter your post image"
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>


      <div>
        <label htmlFor="tags" className="block text-lg mb-2">
          tags
        </label>
        <input
          type="text"
          id="tags"
          name="tags"
          placeholder="Enter your post tags"
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>


      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
      >
        {pending ? "Loading ..." : "Create Post"}
      </button>
    </Form>
  )
}

export default FormPost