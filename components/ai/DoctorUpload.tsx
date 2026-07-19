import { useState } from "react";
import { UploadCloud, X } from "lucide-react";
import { Button } from "../ui/Button";

export function DoctorUpload({ onAnalyze, isLoading }: { onAnalyze: (file: File) => void, isLoading: boolean }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected && selected.type.startsWith("image/")) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const selected = e.dataTransfer.files?.[0];
    if (selected && selected.type.startsWith("image/")) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Upload a Photo</h2>
        <p className="text-gray-500 mt-2">Make sure the affected area is clearly visible.</p>
      </div>

      {!file ? (
        <label 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-colors ${isDragging ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]/10' : 'border-gray-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-light)]/5'}`}
        >
          <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
          <span className="text-sm font-semibold text-gray-700">Click or drag image here</span>
          <span className="text-xs text-gray-400 mt-2">JPEG, PNG or WebP up to 10MB</span>
          <input type="file" className="hidden" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} />
        </label>
      ) : (
        <div className="space-y-6">
          <div className="relative rounded-2xl overflow-hidden border border-gray-200">
            <img src={preview!} alt="Preview" className="w-full max-h-80 object-cover" />
            <button 
              onClick={clearFile}
              className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-md text-gray-700 hover:text-red-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <Button className="w-full" size="lg" onClick={() => onAnalyze(file)} isLoading={isLoading}>
            Analyze Plant
          </Button>
        </div>
      )}
    </div>
  );
}
