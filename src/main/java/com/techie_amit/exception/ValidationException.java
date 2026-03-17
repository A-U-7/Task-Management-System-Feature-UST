package com.techie_amit.exception;

public class ValidationException extends BaseException {
    
    public ValidationException(String fieldName, String fieldValue, String validationRule) {
        super("VALIDATION_ERROR", 
              String.format("Validation failed for field '%s' with value '%s'. Rule: %s", fieldName, fieldValue, validationRule),
              String.format("The value '%s' for %s is invalid. %s", fieldValue, fieldName, getValidationMessage(validationRule)),
              "VALIDATION", 
              null, 
              "WARNING");
    }
    
    public ValidationException(String errorMessage, String userMessage) {
        super("VALIDATION_ERROR", errorMessage, userMessage, "VALIDATION", null, "WARNING");
    }
    
    public ValidationException(String fieldName, String fieldValue, String validationRule, Throwable cause) {
        super("VALIDATION_ERROR", 
              String.format("Validation failed for field '%s' with value '%s'. Rule: %s", fieldName, fieldValue, validationRule),
              String.format("The value '%s' for %s is invalid. %s", fieldValue, fieldName, getValidationMessage(validationRule)),
              "VALIDATION", 
              null, 
              cause);
    }
    
    private static String getValidationMessage(String validationRule) {
        switch (validationRule.toLowerCase()) {
            case "not_null":
                return "This field cannot be empty.";
            case "not_blank":
                return "This field cannot be blank.";
            case "email":
                return "Please enter a valid email address.";
            case "positive":
                return "This value must be positive.";
            case "future":
                return "This date must be in the future.";
            case "past":
                return "This date must be in the past.";
            default:
                return "Please check the input and try again.";
        }
    }
}
