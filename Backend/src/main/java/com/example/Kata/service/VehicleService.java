package com.example.Kata.service;

import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import com.example.Kata.exception.BadRequestException;
import com.example.Kata.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.example.Kata.repository.VehicleRepository;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.example.Kata.dto.VehicleRequest;
import com.example.Kata.dto.VehicleResponse;
import com.example.Kata.model.Vehicle;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    public VehicleResponse addVehicle(VehicleRequest request) {
        Vehicle vehicle = new Vehicle();
        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setCategory(request.getCategory());
        vehicle.setPrice(request.getPrice());
        vehicle.setQuantity(request.getQuantity());
        vehicle.setYear(request.getYear());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setTransmission(request.getTransmission());
        vehicle.setImageUrl(request.getImageUrl());
        vehicle.setDescription(request.getDescription());

        return toResponse(vehicleRepository.save(vehicle));
    }

    public List<VehicleResponse> getAllVehicles() {
        return vehicleRepository.findAll().stream().map(this::toResponse).toList();
    }

    public VehicleResponse getVehicleById(Long id) {
        return toResponse(findOrThrow(id));
    }

    public List<VehicleResponse> searchVehicles(String make, String model, String category,
                                                 BigDecimal minPrice, BigDecimal maxPrice) {
        Specification<Vehicle> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (make != null && !make.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("make")), "%" + make.toLowerCase() + "%"));
            }
            if (model != null && !model.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("model")), "%" + model.toLowerCase() + "%"));
            }
            if (category != null && !category.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("category")), "%" + category.toLowerCase() + "%"));
            }
            if (minPrice != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            }
            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return vehicleRepository.findAll(spec).stream().map(this::toResponse).toList();
    }

    public VehicleResponse updateVehicle(Long id, VehicleRequest request) {
        Vehicle vehicle = findOrThrow(id);

        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setCategory(request.getCategory());
        vehicle.setPrice(request.getPrice());
        vehicle.setQuantity(request.getQuantity());
        vehicle.setYear(request.getYear());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setTransmission(request.getTransmission());
        vehicle.setImageUrl(request.getImageUrl());
        vehicle.setDescription(request.getDescription());

        return toResponse(vehicleRepository.save(vehicle));
    }

    public void deleteVehicle(Long id) {
        Vehicle vehicle = findOrThrow(id);
        vehicleRepository.delete(vehicle);
    }

    public VehicleResponse purchaseVehicle(Long id, Integer quantity) {
        Vehicle vehicle = findOrThrow(id);

        if (vehicle.getQuantity() < quantity) {
            throw new BadRequestException("Not enough stock available. Only " + vehicle.getQuantity() + " left.");
        }

        vehicle.setQuantity(vehicle.getQuantity() - quantity);
        return toResponse(vehicleRepository.save(vehicle));
    }

    public VehicleResponse restockVehicle(Long id, Integer quantity) {
        Vehicle vehicle = findOrThrow(id);
        vehicle.setQuantity(vehicle.getQuantity() + quantity);
        return toResponse(vehicleRepository.save(vehicle));
    }

    private Vehicle findOrThrow(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + id));
    }

    private VehicleResponse toResponse(Vehicle vehicle) {
        return new VehicleResponse(
            vehicle.getId(),
            vehicle.getMake(),
            vehicle.getModel(),
            vehicle.getCategory(),
            vehicle.getPrice(),
            vehicle.getQuantity(),
            vehicle.getYear(),
            vehicle.getFuelType(),
            vehicle.getTransmission(),
            vehicle.getImageUrl(),
            vehicle.getDescription()
        );
    }
}