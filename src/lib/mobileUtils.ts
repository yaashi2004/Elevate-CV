// Mobile detection utilities
export const isMobileDevice = (): boolean => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
};

export const isIOS = (): boolean => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  return /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream;
};

export const isAndroid = (): boolean => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  return /android/i.test(userAgent);
};

export const isSafari = (): boolean => {
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  return /Safari/.test(userAgent) && !/Chrome/.test(userAgent);
};

// File validation utilities for mobile
export const validatePDFFile = (file: File): { isValid: boolean; error?: string } => {
  // Check if file exists
  if (!file || file.size === 0) {
    return { isValid: false, error: 'File is empty or corrupted' };
  }

  // Check file size (10MB limit)
  const maxSize = 10 * 1024 * 1024;
  if (file.size > maxSize) {
    return { isValid: false, error: 'File size must be less than 10MB' };
  }

  // Check MIME type
  if (file.type === 'application/pdf') {
    return { isValid: true };
  }

  // Check file extension (fallback for mobile browsers)
  const fileName = file.name.toLowerCase();
  if (fileName.endsWith('.pdf')) {
    return { isValid: true };
  }

  // For mobile browsers that might not set MIME type correctly
  // We'll be more lenient and let the server validate
  if (isMobileDevice()) {
    return { isValid: true };
  }

  return { isValid: false, error: 'Please upload a valid PDF file' };
};

// Mobile-specific file input attributes
export const getMobileFileInputProps = () => {
  const props: any = {
    accept: '.pdf,application/pdf',
    capture: undefined, // Don't force camera
  };

  // iOS Safari specific attributes
  if (isIOS()) {
    props.accept = '.pdf,application/pdf';
    // iOS Safari sometimes needs explicit file type
    props['data-ios'] = 'true';
  }

  // Android specific attributes
  if (isAndroid()) {
    props.accept = '.pdf,application/pdf';
    // Android Chrome specific
    props['data-android'] = 'true';
  }

  return props;
};

// Mobile upload error messages
export const getMobileUploadErrorMessage = (error: string): string => {
  if (isIOS()) {
    if (error.includes('permission')) {
      return 'Please allow access to your files in Settings > Safari > Camera & Microphone';
    }
    if (error.includes('size')) {
      return 'File is too large. Please try a smaller PDF file.';
    }
  }

  if (isAndroid()) {
    if (error.includes('permission')) {
      return 'Please allow file access in your browser settings';
    }
    if (error.includes('size')) {
      return 'File is too large. Please try a smaller PDF file.';
    }
  }

  return error;
};

// Mobile-specific tips
export const getMobileUploadTips = (): string[] => {
  const tips = [];

  if (isIOS()) {
    tips.push('💡 Tap "Browse" to access your Files app');
    tips.push('💡 If you can\'t see your PDF, try the "Documents" folder');
    tips.push('💡 Make sure your PDF is not password protected');
  }

  if (isAndroid()) {
    tips.push('💡 Tap "Browse" to access your file manager');
    tips.push('💡 Look in "Downloads" or "Documents" folder');
    tips.push('💡 Make sure your PDF is not password protected');
  }

  return tips;
};

