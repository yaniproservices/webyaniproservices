import { trpc } from "@/lib/trpc";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getAvatarUrl } from "@/lib/avatarGenerator";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HomeReviewSummary } from "@/components/HomeSupportingContent";

const reviewSchema = z.object({
  clientName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  clientEmail: z.string().email("Email inválido"),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  content: z.string().min(10, "La reseña debe tener al menos 10 caracteres"),
  service: z.string().optional(),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

export default function Testimonios() {
  const { data: reviews, isLoading } = trpc.reviews.listApproved.useQuery();
  const { data: avgRating } = trpc.reviews.averageRating.useQuery();
  const submitReview = trpc.reviews.submit.useMutation();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 5, service: "" },
  });

  const onSubmit = async (data: ReviewFormData) => {
    try {
      await submitReview.mutateAsync({
        ...data,
        rating: selectedRating,
      });
      toast.success("¡Gracias por tu reseña! Será revisada y publicada pronto.");
      reset();
      setIsOpen(false);
      setSelectedRating(5);
    } catch (error) {
      toast.error("Error al enviar la reseña. Intenta de nuevo.");
    }
  };

  const renderStars = (rating: number, size: number = 16) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={star <= rating ? "fill-[#F1BB4C] text-[#F1BB4C]" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Header */}
      <div className="bg-[#F8F6F1] border-b-4 border-[#F1BB4C] py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block w-16 h-1 bg-[#F1BB4C] rounded-full mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#001A5E]">Lo que dicen nuestros clientes</h1>
          <p className="text-[#001A5E]/70 text-lg max-w-2xl mx-auto">
            Experiencias reales de personas que confiaron en nosotros
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Average Rating Card - Always Visible */}
        {avgRating && avgRating > 0 && (
          <Card className="mb-16 p-10 bg-gradient-to-r from-[#001A5E]/5 to-[#F1BB4C]/5 border-2 border-[#F1BB4C]/30 shadow-lg card-hover-lift fade-in-up">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <p className="text-[#001A5E]/60 mb-4 font-semibold text-sm uppercase tracking-widest">
                  Calificación General
                </p>
                  <div className="flex items-center gap-6">
                    <div className="text-6xl font-bold text-[#F1BB4C]">
                      {Math.round((avgRating / 5) * 100)}%
                    </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2">
                      {renderStars(Math.round(avgRating), 24)}
                    </div>
                    <p className="text-sm text-[#001A5E]/60 font-medium">
                      Basado en {reviews?.length || 0} opiniones verificadas
                    </p>
                  </div>
                </div>
              </div>
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#F1BB4C] text-[#001A5E] hover:bg-[#F1BB4C]/90 text-lg px-8 py-6 font-semibold btn-primary">
                    Dejar mi Opinión
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Comparte tu experiencia</DialogTitle>
                    <DialogDescription>
                      Tu opinión nos ayuda a mejorar y a otros clientes a tomar decisiones
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nombre</label>
                      <Input
                        {...register("clientName")}
                        placeholder="Tu nombre"
                        className="border-gray-300"
                      />
                      {errors.clientName && (
                        <p className="text-red-500 text-sm mt-1">{errors.clientName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input
                        {...register("clientEmail")}
                        type="email"
                        placeholder="tu@email.com"
                        className="border-gray-300"
                      />
                      {errors.clientEmail && (
                        <p className="text-red-500 text-sm mt-1">{errors.clientEmail.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Servicio</label>
                      <Input
                        {...register("service")}
                        placeholder="Ej: Migratorio USCIS"
                        className="border-gray-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Tu Calificación</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setSelectedRating(star)}
                            className="transition-transform hover:scale-110"
                          >
                            <Star
                              size={28}
                              className={
                                star <= selectedRating
                                  ? "fill-[#F1BB4C] text-[#F1BB4C]"
                                  : "text-gray-300"
                              }
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Título</label>
                      <Input
                        {...register("title")}
                        placeholder="Ej: Excelente servicio y atención"
                        className="border-gray-300"
                      />
                      {errors.title && (
                        <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Tu Opinión</label>
                      <Textarea
                        {...register("content")}
                        placeholder="Cuéntanos tu experiencia con nuestros servicios..."
                        className="border-gray-300 min-h-[120px]"
                      />
                      {errors.content && (
                        <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={submitReview.isPending}
                      className="w-full bg-[#001A5E] hover:bg-[#001A5E]/90 btn-primary"
                    >
                      {submitReview.isPending ? "Enviando..." : "Publicar Opinión"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </Card>
        )}

        {/* All Reviews Section */}
        {isLoading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#F1BB4C] border-t-[#001A5E] mx-auto mb-6"></div>
            <p className="text-[#001A5E]/60 text-lg">Cargando opiniones...</p>
          </div>
        ) : reviews && reviews.length > 0 ? (
          <div>
            <h2 className="text-3xl font-bold text-[#001A5E] mb-10 fade-in-up">
              Todas las Opiniones ({reviews.length})
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <Card
                  key={review.id}
                  className="p-6 bg-white border border-[#001A5E]/5 shadow-sm hover:shadow-xl hover:border-[#F1BB4C]/40 transition-all duration-300 card-hover-lift fade-in-up"
                  style={{
                    animationDelay: `${index * 0.05}s`,
                  }}
                >
                  <div className="mb-4">
                    {renderStars(review.rating, 18)}
                  </div>
                  <h3 className="font-bold text-lg text-[#001A5E] mb-2 line-clamp-2">
                    {review.title}
                  </h3>
                  <div className="mb-4 flex items-center gap-3">
                    <img
                      src={getAvatarUrl(review.clientName)}
                      alt={review.clientName}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#001A5E]">
                        {review.clientName}
                      </p>
                      {review.service && (
                        <p className="text-xs text-[#001A5E]/60">
                          Servicio: {review.service}
                        </p>
                      )}
                      <p className="text-xs text-[#001A5E]/40">
                        {new Date(review.createdAt).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="text-[#001A5E]/70 text-sm leading-relaxed line-clamp-4">
                    {review.content}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-[#001A5E]/60 text-lg mb-6">
              Aún no hay opiniones. ¡Sé el primero en compartir tu experiencia!
            </p>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#F1BB4C] text-[#001A5E] hover:bg-[#F1BB4C]/90 text-lg px-8 py-6 btn-primary">
                  Dejar mi Opinión
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Comparte tu experiencia</DialogTitle>
                  <DialogDescription>
                    Tu opinión nos ayuda a mejorar y a otros clientes a tomar decisiones
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nombre</label>
                    <Input
                      {...register("clientName")}
                      placeholder="Tu nombre"
                      className="border-gray-300"
                    />
                    {errors.clientName && (
                      <p className="text-red-500 text-sm mt-1">{errors.clientName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      {...register("clientEmail")}
                      type="email"
                      placeholder="tu@email.com"
                      className="border-gray-300"
                    />
                    {errors.clientEmail && (
                      <p className="text-red-500 text-sm mt-1">{errors.clientEmail.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Servicio</label>
                    <Input
                      {...register("service")}
                      placeholder="Ej: Migratorio USCIS"
                      className="border-gray-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tu Calificación</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setSelectedRating(star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={28}
                            className={
                              star <= selectedRating
                                ? "fill-[#F1BB4C] text-[#F1BB4C]"
                                : "text-gray-300"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Título</label>
                    <Input
                      {...register("title")}
                      placeholder="Ej: Excelente servicio y atención"
                      className="border-gray-300"
                    />
                    {errors.title && (
                      <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tu Opinión</label>
                    <Textarea
                      {...register("content")}
                      placeholder="Cuéntanos tu experiencia con nuestros servicios..."
                      className="border-gray-300 min-h-[120px]"
                    />
                    {errors.content && (
                      <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={submitReview.isPending}
                    className="w-full bg-[#001A5E] hover:bg-[#001A5E]/90 btn-primary"
                  >
                    {submitReview.isPending ? "Enviando..." : "Publicar Opinión"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>
      <HomeReviewSummary />
    </div>
  );
}
