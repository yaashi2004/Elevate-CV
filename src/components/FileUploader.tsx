import { useCallback, useRef, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, Smartphone } from 'lucide-react';
import { isMobileDevice, validatePDFFile, getMobileFileInputProps, getMobileUploadTips } from '@/lib/mobileUtils';

interface FileUploaderProps {
  onFileSelect: (file: File | null) => void;
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Detect mobile device
  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

  const handleFileValidation = (file: File): boolean => {
    const validation = validatePDFFile(file);
    if (!validation.isValid) {
      alert(validation.error || 'Please upload a valid PDF file');
      return false;
    }
    return true;
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const isValid = handleFileValidation(file);
      if (isValid) {
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  // Mobile-specific file input handler
  const handleMobileFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const isValid = handleFileValidation(file);
      if (isValid) {
        onFileSelect(file);
      }
    }
    // Reset input value to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: false,
    // Disable drag and drop on mobile
    noDragEventsBubbling: isMobile,
    noClick: isMobile
  });

  // Mobile-specific file input
  if (isMobile) {
    const mobileProps = getMobileFileInputProps();
    const mobileTips = getMobileUploadTips();
    
    return (
      <div className="space-y-4">
        {/* Mobile file input */}
        <div className="border-2 border-dashed rounded-lg p-6 text-center transition-colors border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800">
          <input
            ref={fileInputRef}
            type="file"
            {...mobileProps}
            onChange={handleMobileFileSelect}
            className="hidden"
            id="mobile-file-input"
          />
          <label
            htmlFor="mobile-file-input"
            className="flex flex-col items-center space-y-4 cursor-pointer"
          >
            <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-700">
              <Smartphone className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Select PDF Resume
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Tap to choose a PDF file from your device
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
              <File className="h-3 w-3" />
              <span>PDF files only (max 10MB)</span>
            </div>
          </label>
        </div>
        
        {/* Mobile-specific tips */}
        <div className="space-y-2">
          {mobileTips.map((tip, index) => (
            <p key={index} className="text-xs text-gray-500 dark:text-gray-400 text-center">
              {tip}
            </p>
          ))}
        </div>
      </div>
    );
  }

  // Desktop dropzone (unchanged)
  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
        ${isDragActive 
          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30' 
          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 dark:hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
        }
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center space-y-4">
        <div className={`p-3 rounded-full ${isDragActive ? 'bg-primary-100 dark:bg-primary-800' : 'bg-gray-100 dark:bg-gray-700'}`}>
          <Upload className={`h-6 w-6 ${isDragActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500'}`} />
        </div>
        <div>
          <p className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Drag and drop a PDF file here, or click to browse
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
          <File className="h-3 w-3" />
          <span>PDF files only (max 10MB)</span>
        </div>
      </div>
    </div>
  );
};

export default FileUploader; 