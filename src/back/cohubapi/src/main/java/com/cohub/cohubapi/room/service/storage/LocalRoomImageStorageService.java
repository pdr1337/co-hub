package com.cohub.cohubapi.room.service.storage;

import com.cohub.cohubapi.common.exception.BadRequestException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class LocalRoomImageStorageService implements RoomImageStorageService {

    private static final List<String> ALLOWED_CONTENT_TYPES = List.of(
            "image/jpeg",
            "image/png",
            "image/webp"
    );

    private final Path uploadDirectory;
    private final long maxFileSizeBytes;

    public LocalRoomImageStorageService(
            @Value("${app.upload.rooms-dir:uploads/rooms}") String uploadDirectory,
            @Value("${app.upload.rooms-max-file-size-bytes:5242880}") long maxFileSizeBytes
    ) {
        this.uploadDirectory = Path.of(uploadDirectory).toAbsolutePath().normalize();
        this.maxFileSizeBytes = maxFileSizeBytes;
    }

    @Override
    public String store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Imagem da sala e obrigatoria.");
        }

        if (!ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new BadRequestException("Tipo de arquivo da imagem da sala invalido.");
        }

        if (file.getSize() > maxFileSizeBytes) {
            throw new BadRequestException("Imagem da sala excede tamanho maximo permitido.");
        }

        String extension = resolveExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID() + extension;

        try {
            Files.createDirectories(uploadDirectory);
            Files.copy(file.getInputStream(), uploadDirectory.resolve(filename), StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException exception) {
            throw new IllegalStateException("Falha ao armazenar imagem da sala.", exception);
        }

        return "/uploads/rooms/" + filename;
    }

    private String resolveExtension(String originalFilename) {
        if (originalFilename == null) {
            return ".bin";
        }

        int dotIndex = originalFilename.lastIndexOf('.');
        if (dotIndex < 0) {
            return ".bin";
        }

        return originalFilename.substring(dotIndex).toLowerCase();
    }
}
