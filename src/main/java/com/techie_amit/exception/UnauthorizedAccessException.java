package com.techie_amit.exception;

public class UnauthorizedAccessException extends BaseException {
    
    public UnauthorizedAccessException(String resourceType, Long resourceId, String action) {
        super("UNAUTHORIZED_ACCESS", 
              String.format("Access denied for %s with ID: %d. Action: %s", resourceType, resourceId, action),
              String.format("You don't have permission to %s this %s. Please contact your administrator.", action.toLowerCase(), resourceType.toLowerCase()),
              resourceType, 
              resourceId, 
              "ERROR");
    }
    
    public UnauthorizedAccessException(String resourceType, String action) {
        super("UNAUTHORIZED_ACCESS", 
              String.format("Access denied for %s. Action: %s", resourceType, action),
              String.format("You don't have permission to %s this %s. Please contact your administrator.", action.toLowerCase(), resourceType.toLowerCase()),
              resourceType, 
              null, 
              "ERROR");
    }
    
    public UnauthorizedAccessException(String resourceType, Long resourceId, String action, Throwable cause) {
        super("UNAUTHORIZED_ACCESS", 
              String.format("Access denied for %s with ID: %d. Action: %s", resourceType, resourceId, action),
              String.format("You don't have permission to %s this %s. Please contact your administrator.", action.toLowerCase(), resourceType.toLowerCase()),
              resourceType, 
              resourceId, 
              cause);
    }
}
