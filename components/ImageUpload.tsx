"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, ImageIcon, Camera } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ImageUploadProps {
    image: string | null;
    onImageChange: (image: string | null) => void;
}

export default function ImageUpload({ image, onImageChange }: ImageUploadProps) {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFile = (file: File) => {
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onImageChange(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const removeImage = () => {
        onImageChange(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div className="grid w-full items-center gap-2">
                <Label htmlFor="image-upload" className="text-lg font-medium">Upload Crop Image</Label>

                {!image ? (
                    <div
                        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ease-in-out
              ${dragActive ? "border-primary bg-primary/10" : "border-muted-foreground/25 bg-muted/50 hover:bg-muted/80"}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current?.click()}
                    >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                            <div className="bg-background p-4 rounded-full mb-3 shadow-sm">
                                <ImageIcon className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <p className="mb-2 text-sm text-foreground font-semibold">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-xs text-muted-foreground">
                                SVG, PNG, JPG or WEBP (Max 5MB)
                            </p>
                            <div className="flex items-center gap-2 mt-4">
                                <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}>
                                    <ImageIcon className="w-4 h-4 mr-2" />
                                    Select File
                                </Button>
                                {/* Future: Add Camera support */}
                            </div>
                        </div>
                        <Input
                            id="image-upload"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={inputRef}
                            onChange={handleChange}
                        />
                    </div>
                ) : (
                    <div className="relative w-full h-64 rounded-lg overflow-hidden border border-border shadow-md">
                        <Image
                            src={image}
                            alt="Uploaded crop"
                            fill
                            className="object-contain bg-black/5"
                        />
                        <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2 rounded-full h-8 w-8 shadow-sm"
                            onClick={removeImage}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
