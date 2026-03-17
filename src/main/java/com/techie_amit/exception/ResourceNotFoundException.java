package com.techie_amit.exception;

public class ResourceNotFoundException extends BaseException {
    
    public ResourceNotFoundException(String resourceType, Long resourceId) {
        super("RESOURCE_NOT_FOUND", 
              String.format("%s not found with ID: %d", resourceType, resourceId),
              String.format("The requested %s could not be found. Please check the ID and try again.", resourceType.toLowerCase()),
              resourceType, 
              resourceId, 
              "WARNING");
    }
    
    public ResourceNotFoundException(String resourceType, String fieldName, Object fieldValue) {
        super("RESOURCE_NOT_FOUND", 
              String.format("%s not found with %s: %s", resourceType, fieldName, fieldValue),
              String.format("The requested %s could not be found. Please check the %s and try again.", resourceType.toLowerCase(), fieldName),
              resourceType, 
              null, 
              "WARNING");
    }
    
    public ResourceNotFoundException(String resourceType, Long resourceId, Throwable cause) {
        super("RESOURCE_NOT_FOUND", 
              String.format("%s not found with ID: %d", resourceType, resourceId),
              String.format("The requested %s could not be found. Please check the ID and try again.", resourceType.toLowerCase()),
              resourceType, 
              resourceId, 
              cause);
    }
}
