import prisma from "@/lib/prisma";
import FormProduct from "./components/formProduct";

interface initialState {
  message : string
}

export default function NewPost() {
  async function createProduct(initialState: initialState, formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const price = parseInt(formData.get("price") as string);
    const image = formData.get("image") as string;
    const slug = name
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^\w-]+/g, "");
    const tags = (formData.get("tags") as string).replace(/\s/g, "");

    await prisma.product.create({
      data: {
        name,
        description,
        category,
        price,
        image,
        slug,
        tags,
        standId : "cmez6uswo00001wlcdsxchxpx",
      },
    });

    return {
      message : "Success"
    };

    // revalidatePath("/example/post");
    // redirect("/example/post");
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>
      <FormProduct createProduct={createProduct} />
    </div>
  );
}