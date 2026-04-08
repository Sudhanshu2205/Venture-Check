"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type DeleteIdeaButtonProps = {
  id: string;
};

export function DeleteIdeaButton({ id }: DeleteIdeaButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    const isConfirmed = window.confirm(
      "Delete this idea and its AI report? This action cannot be undone."
    );

    if (!isConfirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/ideas/${id}`, {
        method: "DELETE"
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Failed to delete the idea.");
      }

      toast.success("Idea deleted", {
        description: "The report has been removed from your dashboard."
      });
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error("Delete failed", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while deleting the idea."
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Button
      type="button"
      variant="destructive"
      onClick={handleDelete}
      disabled={isDeleting}
      className="w-full sm:w-auto"
    >
      {isDeleting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Removing...
        </>
      ) : (
        <>
          <Trash2 className="h-4 w-4" />
          Delete idea
        </>
      )}
    </Button>
  );
}
