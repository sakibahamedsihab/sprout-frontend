"use client";

import { useState } from "react";
import Link from "next/link";
import { useMinePlants } from "@/lib/queries/useMinePlants";
import { useDeletePlant } from "@/lib/queries/useDeletePlant";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DeleteConfirmModal } from "@/components/ui/DeleteConfirmModal";
import { Eye, Trash2, Plus } from "lucide-react";
import { useToast } from "@/components/ui/useToast";
import { ErrorState } from "@/components/ui/ErrorState";
import { PlantData } from "@/lib/api/plants";

export default function ManagePlantsClient() {
  const { data: plants, isLoading, isError } = useMinePlants();
  const { mutateAsync: deletePlant, isPending: isDeleting } = useDeletePlant();
  const { toast } = useToast();
  
  const [plantToDelete, setPlantToDelete] = useState<PlantData | null>(null);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError) {
    return <ErrorState message="Failed to load your plants. Please try again." onRetry={() => window.location.reload()} />;
  }

  const handleDelete = async () => {
    if (!plantToDelete) return;
    try {
      await deletePlant(plantToDelete._id);
      toast({
        message: "Plant deleted successfully.",
        type: "success",
      });
    } catch (error) {
      toast({
        message: "Failed to delete plant.",
        type: "error",
      });
    } finally {
      setPlantToDelete(null);
    }
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-[var(--color-foreground)]">Manage Your Plants</h1>
        <Link href="/items/add">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Plant
          </Button>
        </Link>
      </div>

      {!plants || plants.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-24 text-center border-dashed border-2">
          <div className="bg-[var(--color-surface)] p-4 rounded-full mb-4">
            <Plus className="w-8 h-8 text-[var(--color-muted)]" />
          </div>
          <h2 className="text-xl font-semibold mb-2">You haven't listed any plants yet</h2>
          <p className="text-[var(--color-muted)] mb-6 max-w-md">
            Start selling your beautiful plants to the Sprout community today. It only takes a few minutes to create a listing.
          </p>
          <Link href="/items/add">
            <Button>Add your first plant</Button>
          </Link>
        </Card>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-[var(--color-border)]">
            <table className="w-full text-left border-collapse bg-[var(--color-background)]">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
                  <th className="p-4 font-medium text-[var(--color-muted)]">Image</th>
                  <th className="p-4 font-medium text-[var(--color-muted)]">Title</th>
                  <th className="p-4 font-medium text-[var(--color-muted)]">Category</th>
                  <th className="p-4 font-medium text-[var(--color-muted)]">Price</th>
                  <th className="p-4 font-medium text-[var(--color-muted)] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {plants.map((plant) => (
                  <tr key={plant._id} className="hover:bg-[var(--color-surface)]/50 transition-colors">
                    <td className="p-4">
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-[var(--color-surface)]">
                        {plant.images[0] ? (
                          <img src={plant.images[0]} alt={plant.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-[var(--color-muted)]">No image</div>
                        )}
                      </div>
                    </td>
                    <td className="p-4 font-medium text-[var(--color-foreground)]">{plant.title}</td>
                    <td className="p-4">
                      <Badge variant="outline" className="capitalize">{plant.category}</Badge>
                    </td>
                    <td className="p-4 font-semibold">${plant.price.toFixed(2)}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/plants/${plant._id}`} target="_blank">
                          <Button variant="ghost" size="sm" aria-label="View plant">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          onClick={() => setPlantToDelete(plant)}
                          aria-label="Delete plant"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards View */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {plants.map((plant) => (
              <Card key={plant._id} className="p-4 flex gap-4 items-center">
                <div className="w-20 h-20 rounded-md overflow-hidden bg-[var(--color-surface)] shrink-0">
                  {plant.images[0] ? (
                    <img src={plant.images[0]} alt={plant.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[var(--color-muted)]">No image</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[var(--color-foreground)] truncate">{plant.title}</h3>
                  <div className="flex items-center gap-2 mt-1 mb-2">
                    <Badge variant="outline" className="capitalize text-[10px] py-0">{plant.category}</Badge>
                    <span className="font-bold text-sm">${plant.price.toFixed(2)}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/plants/${plant._id}`} target="_blank" className="flex-1">
                      <Button variant="secondary" size="sm" className="w-full">
                        <Eye className="w-4 h-4 mr-1" /> View
                      </Button>
                    </Link>
                      <Button 
                      variant="secondary" 
                      size="sm" 
                      className="border-red-200 text-red-500 hover:bg-red-50"
                      onClick={() => setPlantToDelete(plant)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <DeleteConfirmModal
        isOpen={!!plantToDelete}
        onClose={() => setPlantToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Plant"
        description={`Are you sure you want to delete "${plantToDelete?.title}"? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </>
  );
}
