import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Shuffle, Sparkles } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
}

interface RemixDialogProps {
  image: GeneratedImage;
  onClose: () => void;
  onRemixComplete: (image: GeneratedImage) => void;
}

export const RemixDialog = ({ image, onClose, onRemixComplete }: RemixDialogProps) => {
  const [newPrompt, setNewPrompt] = useState(image.prompt);
  const [strength, setStrength] = useState([0.7]);
  const [isRemixing, setIsRemixing] = useState(false);
  const { toast } = useToast();

  // Mock remix images
  const mockRemixImages = [
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
  ];

  const handleRemix = async () => {
    if (!newPrompt.trim()) {
      toast({
        title: "Please enter a prompt",
        description: "Describe how you'd like to modify the image",
        variant: "destructive",
      });
      return;
    }

    setIsRemixing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const remixedImage: GeneratedImage = {
      id: Date.now().toString(),
      url: mockRemixImages[Math.floor(Math.random() * mockRemixImages.length)],
      prompt: newPrompt,
      timestamp: new Date(),
      isLiked: false,
    };

    onRemixComplete(remixedImage);
    setIsRemixing(false);
    
    toast({
      title: "Remix complete!",
      description: "Your new creation is ready",
    });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="glass-card border-accent/30 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shuffle className="w-5 h-5 text-accent" />
            Remix Image
          </DialogTitle>
          <DialogDescription>
            Modify the original image with new instructions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Original Image */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Original Image</h3>
            <div className="flex gap-4">
              <img
                src={image.url}
                alt="Original"
                className="w-24 h-24 object-cover rounded-lg border border-accent/30"
              />
              <div className="flex-1 space-y-2">
                <Badge variant="secondary" className="glass-card">Original Prompt</Badge>
                <p className="text-sm text-muted-foreground">{image.prompt}</p>
              </div>
            </div>
          </div>

          {/* New Prompt */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Remix Instructions</h3>
            <Textarea
              placeholder="Describe how you want to modify the image..."
              value={newPrompt}
              onChange={(e) => setNewPrompt(e.target.value)}
              className="glass-card border-accent/30 min-h-[100px] resize-none"
              maxLength={500}
            />
            <div className="text-xs text-muted-foreground text-right">
              {newPrompt.length}/500
            </div>
          </div>

          {/* Strength Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Remix Strength</h3>
              <Badge variant="outline" className="glass-card">
                {Math.round(strength[0] * 100)}%
              </Badge>
            </div>
            <Slider
              value={strength}
              onValueChange={setStrength}
              max={1}
              min={0.1}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Subtle changes</span>
              <span>Major changes</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="flex-1"
              disabled={isRemixing}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRemix}
              disabled={isRemixing || !newPrompt.trim()}
              className="flex-1"
              variant="hero"
            >
              {isRemixing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  Remixing...
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  Create Remix
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};