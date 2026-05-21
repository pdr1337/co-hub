package com.cohub.cohubapi.room.service.storage;

import org.springframework.web.multipart.MultipartFile;

public interface RoomImageStorageService {

    String store(MultipartFile file);
}
