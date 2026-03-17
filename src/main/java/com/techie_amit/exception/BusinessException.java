package com.techie_amit.exception;

public class BusinessException extends BaseException {
    
    public BusinessException(String errorCode, String errorMessage, String userMessage) {
        super(errorCode, errorMessage, userMessage, "BUSINESS", null, "ERROR");
    }
    
    public BusinessException(String errorCode, String errorMessage, String userMessage, String resourceType, Long resourceId) {
        super(errorCode, errorMessage, userMessage, resourceType, resourceId, "ERROR");
    }
    
    public BusinessException(String errorCode, String errorMessage, String userMessage, Throwable cause) {
        super(errorCode, errorMessage, userMessage, "BUSINESS", null, cause);
    }
    
    public BusinessException(String errorCode, String errorMessage, String userMessage, String resourceType, Long resourceId, Throwable cause) {
        super(errorCode, errorMessage, userMessage, resourceType, resourceId, cause);
    }
    
    public static BusinessException of(String errorCode, String errorMessage, String userMessage) {
        return new BusinessException(errorCode, errorMessage, userMessage);
    }
    
    public static BusinessException of(String errorCode, String errorMessage, String userMessage, String resourceType, Long resourceId) {
        return new BusinessException(errorCode, errorMessage, userMessage, resourceType, resourceId);
    }
}
