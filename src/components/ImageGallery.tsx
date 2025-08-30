import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Download, Share2, MoreHorizontal, Shuffle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
}

interface ImageGalleryProps {
  images: GeneratedImage[];
  onToggleLike: (id: string) => void;
  onRemixImage: (image: GeneratedImage) => void;
}

export const ImageGallery = ({ images, onToggleLike, onRemixImage }: ImageGalleryProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleDownload = (image: GeneratedImage) => {
    // Mock download functionality
    toast({
      title: "Download started",
      description: "Your image is being downloaded",
    });
  };

  const handleShare = (image: GeneratedImage) => {
    // Mock share functionality
    toast({
      title: "Link copied!",
      description: "Share link copied to clipboard",
    });
  };

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="glass-card p-8 max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
            <Shuffle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">No images yet</h3>
          <p className="text-muted-foreground">
            Start creating amazing AI art with your first prompt!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Creations</h2>
        <Badge variant="secondary" className="glass-card">
          {images.length} {images.length === 1 ? 'image' : 'images'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <Card 
            key={image.id} 
            className="glass-card border-accent/30 group overflow-hidden"
            onMouseEnter={() => setHoveredImage(image.id)}
            onMouseLeave={() => setHoveredImage(null)}
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
                hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => onToggleLike(image.id)}
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          image.isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                        }`} 
                      />
                    </Button>
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => handleDownload(image)}
                    >
                      <Download className="w-4 h-4 text-white" />
                    </Button>
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => handleShare(image)}
                    >
                      <Share2 className="w-4 h-4 text-white" />
                    </Button>
                    <Button
                      size="icon"
                      variant="glass"
                      onClick={() => onRemixImage(image)}
                    >
                      <Shuffle className="w-4 h-4 text-white" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {image.prompt}
              </p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{image.timestamp.toLocaleDateString()}</span>
                <div className="flex items-center gap-1">
                  {image.isLiked && (
                    <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};