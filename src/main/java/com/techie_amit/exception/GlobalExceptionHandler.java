package com.techie_amit.exception;

import com.techie_amit.dto.ErrorResponse;
import lombok.extern.slf4j.Slf4j;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;


import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(BaseException.class)
    public ResponseEntity<ErrorResponse> handleBaseException(BaseException ex, WebRequest request) {
        log.error("BaseException occurred: {} - {}", ex.getErrorCode(), ex.getErrorMessage(), ex);
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        
        HttpStatus status = getHttpStatusForException(ex);
        return new ResponseEntity<>(errorResponse, status);
    }
    
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleResourceNotFoundException(ResourceNotFoundException ex, WebRequest request) {
        log.warn("Resource not found: {} - {}", ex.getErrorCode(), ex.getErrorMessage());
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(errorResponse, HttpStatus.NOT_FOUND);
    }
    
    @ExceptionHandler(ResourceAlreadyExistsException.class)
    public ResponseEntity<ErrorResponse> handleResourceAlreadyExistsException(ResourceAlreadyExistsException ex, WebRequest request) {
        log.warn("Resource already exists: {} - {}", ex.getErrorCode(), ex.getErrorMessage());
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(errorResponse, HttpStatus.CONFLICT);
    }
    
    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<ErrorResponse> handleValidationException(ValidationException ex, WebRequest request) {
        log.warn("Validation error: {} - {}", ex.getErrorCode(), ex.getErrorMessage());
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }
    
    @ExceptionHandler(UnauthorizedAccessException.class)
    public ResponseEntity<ErrorResponse> handleUnauthorizedAccessException(UnauthorizedAccessException ex, WebRequest request) {
        log.error("Unauthorized access: {} - {}", ex.getErrorCode(), ex.getErrorMessage());
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(errorResponse, HttpStatus.FORBIDDEN);
    }
    
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleBusinessException(BusinessException ex, WebRequest request) {
        log.error("Business error: {} - {}", ex.getErrorCode(), ex.getErrorMessage(), ex);
        
        ErrorResponse errorResponse = ErrorResponse.fromException(ex, request.getDescription(false).replace("uri=", ""));
        return new ResponseEntity<>(errorResponse, HttpStatus.UNPROCESSABLE_ENTITY);
    }
    
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex, WebRequest request) {
        log.warn("Validation failed for method arguments: {}", ex.getMessage());
        
        List<String> details = ex.getBindingResult().getFieldErrors().stream()
                .map(this::getValidationMessage)
                .collect(Collectors.toList());
        
        ErrorResponse errorResponse = new ErrorResponse(
                "VALIDATION_FAILED",
                "Method argument validation failed",
                "Please check your input and correct the validation errors.",
                "VALIDATION",
                null,
                "WARNING"
        );
        errorResponse.setPath(request.getDescription(false).replace("uri=", ""));
        errorResponse.setDetails(details);
        
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }
    
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolationException(ConstraintViolationException ex, WebRequest request) {
        log.warn("Constraint violation: {}", ex.getMessage());
        
        List<String> details = new ArrayList<>();
        details.add(ex.getConstraintName() + ": " + ex.getMessage());
        
        ErrorResponse errorResponse = new ErrorResponse(
                "CONSTRAINT_VIOLATION",
                "Constraint validation failed",
                "Please check your input and correct the validation errors.",
                "VALIDATION",
                null,
                "WARNING"
        );
        errorResponse.setPath(request.getDescription(false).replace("uri=", ""));
        errorResponse.setDetails(details);
        
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex, WebRequest request) {
        log.error("Unexpected error occurred: {}", ex.getMessage(), ex);
        
        ErrorResponse errorResponse = new ErrorResponse(
                "INTERNAL_SERVER_ERROR",
                "An unexpected error occurred",
                "We're sorry, something went wrong. Please try again later or contact support if the problem persists.",
                "SYSTEM",
                null,
                "ERROR"
        );
        errorResponse.setPath(request.getDescription(false).replace("uri=", ""));
        
        return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR);
    }
    
    private HttpStatus getHttpStatusForException(BaseException ex) {
        if (ex instanceof ResourceNotFoundException) {
            return HttpStatus.NOT_FOUND;
        } else if (ex instanceof ResourceAlreadyExistsException) {
            return HttpStatus.CONFLICT;
        } else if (ex instanceof ValidationException) {
            return HttpStatus.BAD_REQUEST;
        } else if (ex instanceof UnauthorizedAccessException) {
            return HttpStatus.FORBIDDEN;
        } else if (ex instanceof BusinessException) {
            return HttpStatus.UNPROCESSABLE_ENTITY;
        }
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
    
    private String getValidationMessage(FieldError error) {
        return String.format("Field '%s': %s", error.getField(), error.getDefaultMessage());
    }
}
