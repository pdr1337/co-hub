package com.cohub.cohubapi.auth.dto;

import com.cohub.cohubapi.user.dto.UserResponse;

public record AuthResponse(
        String token,
        String tipo,
        long expiresIn,
        UserResponse usuario
) {
}
