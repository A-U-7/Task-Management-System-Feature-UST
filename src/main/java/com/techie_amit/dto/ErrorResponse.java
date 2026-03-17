package com.techie_amit.dto;

import com.techie_amit.exception.BaseException;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {
    
    private String errorCode;
    private String errorMessage;
    private String userMessage;
    private String resourceType;
    private Long resourceId;
    private LocalDateTime timestamp;
    private String severity;
    private String path;
    private List<String> details;
    
    public ErrorResponse(String errorCode, String errorMessage, String userMessage, 
                        String resourceType, Long resourceId, String severity) {
        this.errorCode = errorCode;
        this.errorMessage = errorMessage;
        this.userMessage = userMessage;
        this.resourceType = resourceType;
        this.resourceId = resourceId;
        this.timestamp = LocalDateTime.now();
        this.severity = severity;
    }
    
    public static ErrorResponse fromException(BaseException ex, String path) {
        ErrorResponse response = new ErrorResponse();
        response.setErrorCode(ex.getErrorCode());
        response.setErrorMessage(ex.getErrorMessage());
        response.setUserMessage(ex.getUserMessage());
        response.setResourceType(ex.getResourceType());
        response.setResourceId(ex.getResourceId());
        response.setTimestamp(ex.getTimestamp());
        response.setSeverity(ex.getSeverity());
        response.setPath(path);
        return response;
    }
    
    public static ErrorResponse fromException(BaseException ex, String path, List<String> details) {
        ErrorResponse response = fromException(ex, path);
        response.setDetails(details);
        return response;
    }
}
