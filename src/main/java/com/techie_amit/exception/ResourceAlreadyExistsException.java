package com.techie_amit.exception;

public class ResourceAlreadyExistsException extends BaseException {
    
    public ResourceAlreadyExistsException(String resourceType, String fieldName, Object fieldValue) {
        super("RESOURCE_ALREADY_EXISTS", 
              String.format("%s already exists with %s: %s", resourceType, fieldName, fieldValue),
              String.format("A %s with this %s already exists. Please use a different %s.", resourceType.toLowerCase(), fieldName, fieldName),
              resourceType, 
              null, 
              "WARNING");
    }
    
    public ResourceAlreadyExistsException(String resourceType, Long resourceId) {
        super("RESOURCE_ALREADY_EXISTS", 
              String.format("%s already exists with ID: %d", resourceType, resourceId),
              String.format("A %s with this ID already exists. Please use a different ID.", resourceType.toLowerCase()),
              resourceType, 
              resourceId, 
              "WARNING");
    }
    
    public ResourceAlreadyExistsException(String resourceType, String fieldName, Object fieldValue, Throwable cause) {
        super("RESOURCE_ALREADY_EXISTS", 
              String.format("%s already exists with %s: %s", resourceType, fieldName, fieldValue),
              String.format("A %s with this %s already exists. Please use a different %s.", resourceType.toLowerCase(), fieldName, fieldName),
              resourceType, 
              null, 
              cause);
    }
}
