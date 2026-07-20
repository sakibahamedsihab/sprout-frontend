"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAddPlant } from "@/lib/queries/useAddPlant";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { useToast } from "@/components/ui/useToast";

const addPlantSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100),
  shortDescription: z.string().min(10, "Short description must be at least 10 characters").max(200),
  fullDescription: z.string().min(20, "Full description must be at least 20 characters").max(2000),
  price: z.number().positive("Price must be greater than 0"),
  category: z.enum(["indoor", "outdoor", "succulent", "rare"]),
  location: z.string().min(2, "Location is required"),
  care: z.object({
    water: z.string().min(1, "Water requirement is required"),
    sunlight: z.string().min(1, "Sunlight requirement is required"),
    difficulty: z.enum(["easy", "medium", "hard"]),
  }),
  images: z.array(z.string()).min(1, "At least one image is required").max(5, "Maximum 5 images allowed"),
});

type AddPlantFormType = z.infer<typeof addPlantSchema>;

export default function AddPlantForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { mutateAsync: addPlant, isPending } = useAddPlant();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AddPlantFormType>({
    resolver: zodResolver(addPlantSchema),
    defaultValues: {
      images: [],
      category: "indoor",
      care: {
        difficulty: "easy",
      },
    },
  });

  const images = watch("images");

  const onSubmit = async (data: AddPlantFormType) => {
    try {
      await addPlant(data);
      toast({
        message: "Your plant has been listed successfully!",
        type: "success",
      });
      router.push("/items/manage");
    } catch (error) {
      toast({
        message: error instanceof Error ? error.message : "Failed to add plant",
        type: "error",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
        <div className="space-y-4">
          <div>
            <Input
              label="Title"
              placeholder="e.g. Monstera Deliciosa"
              error={errors.title?.message}
              {...register("title")}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Price ($)"
                type="number"
                step="0.01"
                placeholder="25.00"
                error={errors.price?.message}
                {...register("price", { valueAsNumber: true })}
              />
            </div>
            <div>
              <Input
                label="Location"
                placeholder="e.g. New York, NY"
                error={errors.location?.message}
                {...register("location")}
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-1 text-[var(--color-foreground)]">
              Category
            </label>
            <select
              id="category"
              className={`w-full px-4 py-2 rounded-lg border bg-[var(--color-surface)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors ${
                errors.category ? "border-red-500" : "border-[var(--color-border)]"
              }`}
              {...register("category")}
            >
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
              <option value="succulent">Succulent</option>
              <option value="rare">Rare</option>
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-500">{errors.category.message}</p>
            )}
          </div>

          <div>
            <Input
              label="Short Description"
              placeholder="A brief overview of your plant..."
              error={errors.shortDescription?.message}
              {...register("shortDescription")}
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Full Description</h2>
        <div>
          <label htmlFor="fullDescription" className="sr-only">Full Description</label>
          <textarea
            id="fullDescription"
            className={`w-full px-4 py-2 rounded-lg border bg-[var(--color-surface)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors h-32 resize-none ${
              errors.fullDescription ? "border-red-500" : "border-[var(--color-border)]"
            }`}
            placeholder="Provide all the juicy details about your plant..."
            {...register("fullDescription")}
          />
          {errors.fullDescription && (
            <p className="mt-1 text-sm text-red-500">{errors.fullDescription.message}</p>
          )}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Care Requirements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Input
              label="Water"
              placeholder="e.g. Every 1-2 weeks"
              error={errors.care?.water?.message}
              {...register("care.water")}
            />
          </div>
          <div>
            <Input
              label="Sunlight"
              placeholder="e.g. Bright indirect light"
              error={errors.care?.sunlight?.message}
              {...register("care.sunlight")}
            />
          </div>
          <div>
            <label htmlFor="difficulty" className="block text-sm font-medium mb-1 text-[var(--color-foreground)]">
              Difficulty
            </label>
            <select
              id="difficulty"
              className={`w-full px-4 py-2 rounded-lg border bg-[var(--color-surface)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-colors ${
                errors.care?.difficulty ? "border-red-500" : "border-[var(--color-border)]"
              }`}
              {...register("care.difficulty")}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            {errors.care?.difficulty && (
              <p className="mt-1 text-sm text-red-500">{errors.care.difficulty.message}</p>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Images</h2>
        <ImageUpload
          value={images}
          onChange={(urls) => setValue("images", urls, { shouldValidate: true })}
          maxImages={5}
        />
        {errors.images && (
          <p className="mt-2 text-sm text-red-500">{errors.images.message}</p>
        )}
      </Card>

      <div className="flex justify-end">
        <Button type="submit" size="lg" isLoading={isPending}>
          List Plant
        </Button>
      </div>
    </form>
  );
}
