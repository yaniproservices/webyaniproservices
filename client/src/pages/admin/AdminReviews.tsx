import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Check, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function AdminReviews() {
  const { data: pendingReviews, isLoading, refetch } = trpc.reviews.listPending.useQuery();
  const { data: approvedReviews } = trpc.reviews.listApproved.useQuery();
  const approveReview = trpc.reviews.approve.useMutation();
  const rejectReview = trpc.reviews.reject.useMutation();
  const [activeTab, setActiveTab] = useState<"pending" | "approved">("pending");

  const handleApprove = async (id: number) => {
    try {
      await approveReview.mutateAsync({ id });
      toast.success("Reseña aprobada");
      refetch();
    } catch (error) {
      toast.error("Error al aprobar la reseña");
    }
  };

  const handleReject = async (id: number) => {
    try {
      await rejectReview.mutateAsync({ id });
      toast.success("Reseña rechazada");
      refetch();
    } catch (error) {
      toast.error("Error al rechazar la reseña");
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={star <= rating ? "fill-[#F1BB4C] text-[#F1BB4C]" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando reseñas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Moderación de Reseñas</h1>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("pending")}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === "pending"
              ? "border-primary text-primary"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Pendientes ({pendingReviews?.length || 0})
        </button>
        <button
          onClick={() => setActiveTab("approved")}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === "approved"
              ? "border-primary text-primary"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Aprobadas ({approvedReviews?.length || 0})
        </button>
      </div>

      {/* Pending Reviews */}
      {activeTab === "pending" && (
        <div className="space-y-4">
          {pendingReviews && pendingReviews.length > 0 ? (
            pendingReviews.map((review) => (
              <Card key={review.id} className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{review.title}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">
                        {review.clientName} • {review.clientEmail}
                        {review.service && ` • ${review.service}`}
                      </p>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">{review.content}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(review.createdAt).toLocaleString("es-ES")}
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleApprove(review.id)}
                      disabled={approveReview.isPending}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                    >
                      <Check size={16} />
                      Aprobar
                    </Button>
                    <Button
                      onClick={() => handleReject(review.id)}
                      disabled={rejectReview.isPending}
                      variant="outline"
                      className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Rechazar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-0 shadow-sm p-6 text-center">
              <p className="text-gray-600">No hay reseñas pendientes de aprobación</p>
            </Card>
          )}
        </div>
      )}

      {/* Approved Reviews */}
      {activeTab === "approved" && (
        <div className="space-y-4">
          {approvedReviews && approvedReviews.length > 0 ? (
            approvedReviews.map((review) => (
              <Card key={review.id} className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{review.title}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">
                        {review.clientName} • {review.clientEmail}
                        {review.service && ` • ${review.service}`}
                      </p>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">{review.content}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(review.createdAt).toLocaleString("es-ES")}
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleReject(review.id)}
                      disabled={rejectReview.isPending}
                      variant="outline"
                      className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Eliminar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-0 shadow-sm p-6 text-center">
              <p className="text-gray-600">No hay reseñas aprobadas</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
