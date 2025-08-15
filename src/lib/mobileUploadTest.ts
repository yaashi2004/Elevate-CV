// Mobile upload test utilities
import { isMobileDevice, isIOS, isAndroid, validatePDFFile } from './mobileUtils';

export const testMobileUploadCompatibility = () => {
  const results = {
    isMobile: isMobileDevice(),
    isIOS: isIOS(),
    isAndroid: isAndroid(),
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    vendor: navigator.vendor,
    maxTouchPoints: navigator.maxTouchPoints,
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
  };

  console.log('📱 Mobile Upload Compatibility Test:', results);
  return results;
};

export const testFileValidation = (file: File) => {
  const validation = validatePDFFile(file);
  console.log('📄 File Validation Test:', {
    fileName: file.name,
    fileSize: file.size,
    fileType: file.type,
    validation
  });
  return validation;
};

export const simulateMobileFileUpload = (file: File) => {
  // Simulate mobile file upload process
  console.log('🔄 Simulating Mobile File Upload:', {
    fileName: file.name,
    fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    fileType: file.type,
    isMobile: isMobileDevice()
  });

  return new Promise((resolve, reject) => {
    // Simulate upload delay
    setTimeout(() => {
      const validation = validatePDFFile(file);
      if (validation.isValid) {
        resolve({ success: true, file });
      } else {
        reject(new Error(validation.error));
      }
    }, 1000);
  });
};

// Browser capability detection
export const detectBrowserCapabilities = () => {
  const capabilities = {
    // File API support
    fileAPI: 'File' in window,
    fileReaderAPI: 'FileReader' in window,
    fileListAPI: 'FileList' in window,
    
    // Drag and Drop support
    dragAndDrop: 'ondragstart' in document.createElement('div'),
    
    // Touch support
    touchSupport: 'ontouchstart' in window,
    maxTouchPoints: navigator.maxTouchPoints,
    
    // Storage support
    localStorage: 'localStorage' in window,
    sessionStorage: 'sessionStorage' in window,
    
    // Network
    onLine: navigator.onLine,
    connection: (navigator as any).connection?.effectiveType || 'unknown',
  };

  console.log('🔍 Browser Capabilities:', capabilities);
  return capabilities;
};

// Mobile-specific recommendations
export const getMobileRecommendations = () => {
  const recommendations = [];
  
  if (isIOS()) {
    recommendations.push('📱 iOS detected: Use native file picker for better compatibility');
    recommendations.push('📱 iOS detected: Consider adding camera capture option');
  }
  
  if (isAndroid()) {
    recommendations.push('🤖 Android detected: File manager integration recommended');
    recommendations.push('🤖 Android detected: Consider adding document scanner option');
  }
  
  if (!isMobileDevice()) {
    recommendations.push('💻 Desktop detected: Drag and drop should work well');
  }
  
  return recommendations;
};

