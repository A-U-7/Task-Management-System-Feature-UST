package com.techie_amit.exception;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class BaseException extends RuntimeException {
    
    private String errorCode;
    private String errorMessage;
    private String userMessage;
    private String resourceType;
    private Long resourceId;
    private LocalDateTime timestamp;
    private String severity;
    
    public BaseException(String errorCode, String errorMessage, String userMessage, 
                        String resourceType, Long resourceId) {
        super(errorMessage);
        this.errorCode = errorCode;
        this.errorMessage = errorMessage;
        this.userMessage = userMessage;
        this.resourceType = resourceType;
        this.resourceId = resourceId;
        this.timestamp = LocalDateTime.now();
        this.severity = "ERROR";
    }
    
    public BaseException(String errorCode, String errorMessage, String userMessage, 
                        String resourceType, Long resourceId, Throwable cause) {
        super(errorMessage, cause);
        this.errorCode = errorCode;
        this.errorMessage = errorMessage;
        this.userMessage = userMessage;
        this.resourceType = resourceType;
        this.resourceId = resourceId;
        this.timestamp = LocalDateTime.now();
        this.severity = "ERROR";
    }
    
    public BaseException(String errorCode, String errorMessage, String userMessage, 
                        String resourceType, Long resourceId, String severity) {
        super(errorMessage);
        this.errorCode = errorCode;
        this.errorMessage = errorMessage;
        this.userMessage = userMessage;
        this.resourceType = resourceType;
        this.resourceId = resourceId;
        this.timestamp = LocalDateTime.now();
        this.severity = severity;
    }
}
