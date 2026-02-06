import React, { useCallback, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, X } from "lucide-react";

interface ImageUploadProps {
    onImageSelected: (file: File) => void;
    isLoading: boolean;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, isLoading }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFile = useCallback((file: File) => {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            onImageSelected(file);
        }
    }, [onImageSelected]);

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, [handleFile]);

    const onDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const clearImage = () => {
        setPreview(null);
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <Card className={`border-2 border-dashed transition-colors ${isDragging ? 'border-primary bg-secondary/20' : 'border-border'}`}>
                <CardContent className="p-6">
                    {preview ? (
                        <div className="relative">
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full h-64 object-cover rounded-lg shadow-md"
                            />
                            <Button
                                variant="destructive"
                                size="icon"
                                className="absolute top-2 right-2 rounded-full w-8 h-8"
                                onClick={clearImage}
                                disabled={isLoading}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    ) : (
                        <div
                            className="flex flex-col items-center justify-center h-64 cursor-pointer hover:bg-muted/50 rounded-lg transition-colors"
                            onDrop={onDrop}
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                        >
                            <div className="bg-primary/10 p-4 rounded-full mb-4">
                                <Upload className="h-8 w-8 text-primary" />
                            </div>
                            <p className="text-sm font-medium text-foreground mb-1">
                                Drag & drop your coffee bean image here
                            </p>
                            <p className="text-xs text-muted-foreground mb-4">
                                Supports JPG, PNG
                            </p>
                            <div className="relative">
                                <input
                                    type="file"
                                    id="image-upload"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleChange}
                                    disabled={isLoading}
                                />
                                <Button
                                    variant="outline"
                                    onClick={() => document.getElementById('image-upload')?.click()}
                                    disabled={isLoading}
                                >
                                    Select File
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
