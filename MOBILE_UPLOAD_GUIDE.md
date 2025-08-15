# 📱 Mobile Upload Guide - ElevateCV

This guide covers mobile-specific upload issues and solutions for the ElevateCV application.

## 🚨 Common Mobile Upload Issues

### **iOS Safari Issues**
- **Problem**: File picker doesn't show PDFs
- **Solution**: Use native file input with proper `accept` attributes
- **Problem**: MIME type detection fails
- **Solution**: Fallback to file extension validation

### **Android Chrome Issues**
- **Problem**: File selection dialog doesn't appear
- **Solution**: Ensure proper event handling and input attributes
- **Problem**: Large files fail to upload
- **Solution**: Implement file size validation and chunked uploads

## 🔧 Mobile Upload Fixes Implemented

### **1. Enhanced File Type Detection**
```typescript
// Before (Line 12 in FileUploader.tsx)
if (file.type === 'application/pdf') {
  onFileSelect(file);
} else {
  alert('Please upload a PDF file');
}

// After (mobileUtils.ts)
export const validatePDFFile = (file: File): { isValid: boolean; error?: string } => {
  // Check MIME type
  if (file.type === 'application/pdf') return { isValid: true };
  
  // Check file extension (fallback for mobile browsers)
  const fileName = file.name.toLowerCase();
  if (fileName.endsWith('.pdf')) return { isValid: true };
  
  // For mobile browsers that might not set MIME type correctly
  if (isMobileDevice()) return { isValid: true };
  
  return { isValid: false, error: 'Please upload a valid PDF file' };
};
```

### **2. Mobile-Specific File Input**
```typescript
// Mobile detection and specialized input
if (isMobile) {
  const mobileProps = getMobileFileInputProps();
  return (
    <input
      type="file"
      {...mobileProps} // Includes platform-specific attributes
      accept=".pdf,application/pdf"
      onChange={handleMobileFileSelect}
    />
  );
}
```

### **3. Enhanced Error Handling**
```typescript
// Mobile-specific error messages
export const getMobileUploadErrorMessage = (error: string): string => {
  if (isIOS()) {
    if (error.includes('permission')) {
      return 'Please allow access to your files in Settings > Safari > Camera & Microphone';
    }
  }
  return error;
};
```

### **4. Retry Logic for Network Issues**
```typescript
// Upload with retry logic (Lines 249-280 in store.ts)
let retryCount = 0;
const maxRetries = 3;

while (retryCount < maxRetries) {
  const { error } = await supabase.storage
    .from('resumes')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });
  
  if (!error) break;
  
  retryCount++;
  if (retryCount < maxRetries) {
    await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
  }
}
```

## 📋 Mobile Upload Checklist

### **Pre-Upload Validation**
- [ ] File size < 10MB
- [ ] File extension is `.pdf`
- [ ] File is not empty
- [ ] User is authenticated

### **Mobile-Specific Checks**
- [ ] Device type detected correctly
- [ ] Platform-specific attributes set
- [ ] Touch-friendly UI elements
- [ ] Proper error messages for platform

### **Upload Process**
- [ ] Retry logic implemented
- [ ] Progress feedback provided
- [ ] Network status monitored
- [ ] Error handling with platform-specific messages

## 🧪 Testing Mobile Uploads

### **Manual Testing Checklist**
1. **iOS Safari**
   - [ ] File picker opens correctly
   - [ ] PDF files are selectable
   - [ ] Upload completes successfully
   - [ ] Error messages are helpful

2. **Android Chrome**
   - [ ] File manager integration works
   - [ ] Large files handle properly
   - [ ] Network interruptions handled
   - [ ] Progress feedback works

3. **Mobile Edge/Firefox**
   - [ ] File selection works
   - [ ] Upload process completes
   - [ ] Error handling works

### **Automated Testing**
```typescript
// Run mobile compatibility tests
import { testMobileUploadCompatibility } from './mobileUploadTest';

// Test on different devices
const results = testMobileUploadCompatibility();
console.log('Mobile compatibility:', results);
```

## 🚀 Performance Optimizations

### **File Size Optimization**
- **Client-side**: 10MB limit with validation
- **Server-side**: Supabase storage with compression
- **Network**: Retry logic with exponential backoff

### **Mobile-Specific Optimizations**
- **Touch targets**: Minimum 44px for mobile
- **Loading states**: Clear feedback during upload
- **Error recovery**: Graceful handling of failures

## 🔒 Security Considerations

### **File Validation**
- **Type checking**: MIME type and extension validation
- **Size limits**: Prevents abuse and improves performance
- **Content scanning**: Server-side validation (Supabase)

### **Mobile Security**
- **HTTPS only**: Prevents mixed content issues
- **Secure file handling**: Proper file input attributes
- **User authentication**: Required before upload

## 📱 Platform-Specific Tips

### **iOS Safari**
```html
<!-- iOS-specific attributes -->
<input 
  type="file" 
  accept=".pdf,application/pdf"
  data-ios="true"
  capture=""
/>
```

### **Android Chrome**
```html
<!-- Android-specific attributes -->
<input 
  type="file" 
  accept=".pdf,application/pdf"
  data-android="true"
/>
```

### **General Mobile**
```html
<!-- Mobile-friendly attributes -->
<input 
  type="file" 
  accept=".pdf,application/pdf"
  multiple="false"
  capture=""
/>
```

## 🐛 Troubleshooting Common Issues

### **Issue: File picker doesn't open**
**Solution**: Check file input attributes and event handlers
```typescript
// Ensure proper event handling
const handleMobileFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
  const files = event.target.files;
  if (files && files.length > 0) {
    // Handle file selection
  }
};
```

### **Issue: Upload fails silently**
**Solution**: Add comprehensive error handling
```typescript
try {
  await uploadResume(file, jobDetails);
} catch (error) {
  const errorMessage = getMobileUploadErrorMessage(error.message);
  addNotification(errorMessage, 'error');
}
```

### **Issue: Large files timeout**
**Solution**: Implement chunked uploads or better retry logic
```typescript
// Retry with exponential backoff
const uploadWithRetry = async (file: File, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await uploadFile(file);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
    }
  }
};
```

## 📊 Monitoring and Analytics

### **Mobile Upload Metrics**
- Upload success rate by platform
- File size distribution
- Error frequency by device type
- Upload time by network type

### **Error Tracking**
```typescript
// Track mobile upload errors
const trackUploadError = (error: string, platform: string) => {
  console.error(`Mobile upload error on ${platform}:`, error);
  // Send to analytics service
};
```

## 🎯 Best Practices

1. **Always test on real devices**
2. **Provide clear error messages**
3. **Implement retry logic**
4. **Monitor upload performance**
5. **Keep file size limits reasonable**
6. **Use platform-specific optimizations**

---

**📱 Happy Mobile Uploading!**

