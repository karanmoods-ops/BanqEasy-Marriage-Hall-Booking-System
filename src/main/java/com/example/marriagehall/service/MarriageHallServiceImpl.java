package com.example.marriagehall.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.marriagehall.dto.HallBookingDTO;
import com.example.marriagehall.entity.MarriageHallBooking;
import com.example.marriagehall.exception.BookingConflictException;
import com.example.marriagehall.exception.ResourceNotFoundException;
import com.example.marriagehall.repository.MarriageHallRepository;

@Service
@Transactional
public class MarriageHallServiceImpl implements MarriageHallService {

    private final MarriageHallRepository repository;

    public MarriageHallServiceImpl(MarriageHallRepository repository) {
        this.repository = repository;
    }

    @Override
    public HallBookingDTO addBooking(HallBookingDTO dto) {
        checkHallAvailability(dto, null);
        MarriageHallBooking booking = toEntity(dto);
        booking.setBookingId(null);
        return toDTO(repository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getAllBookings() {
        return repository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public HallBookingDTO getBookingById(Integer id) {
        return toDTO(findBooking(id));
    }

    @Override
    public HallBookingDTO updateBooking(Integer id, HallBookingDTO dto) {
        MarriageHallBooking existing = findBooking(id);
        checkHallAvailability(dto, id);
        existing.setCustomerName(dto.getCustomerName());
        existing.setHallName(dto.getHallName());
        existing.setEventDate(dto.getEventDate());
        existing.setHallCapacity(dto.getHallCapacity());
        existing.setRentAmount(dto.getRentAmount());
        existing.setBookingStatus(dto.getBookingStatus().trim().toUpperCase());
        return toDTO(repository.save(existing));
    }

    @Override
    public void cancelBooking(Integer id) {
        repository.delete(findBooking(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByDateRange(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start)) {
            throw new IllegalArgumentException("Provide valid dates: end must not be before start");
        }
        return repository.findByEventDateBetween(start, end).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByMinimumCapacity(Integer capacity) {
        return repository.findByHallCapacityGreaterThanEqual(capacity).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HallBookingDTO> getBookingsByStatus(String status) {
        return repository.findByBookingStatusIgnoreCase(status).stream().map(this::toDTO).toList();
    }

    private MarriageHallBooking findBooking(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
    }

    private void checkHallAvailability(HallBookingDTO dto, Integer currentBookingId) {
        // A cancelled incoming booking does not reserve the hall/date.
        if ("CANCELLED".equalsIgnoreCase(dto.getBookingStatus())) {
            return;
        }

        List<MarriageHallBooking> sameHallAndDate =
                repository.findByHallNameIgnoreCaseAndEventDate(dto.getHallName(), dto.getEventDate());

        boolean conflict = sameHallAndDate.stream().anyMatch(existing ->
                !"CANCELLED".equalsIgnoreCase(existing.getBookingStatus())
                && (currentBookingId == null || !existing.getBookingId().equals(currentBookingId)));

        if (conflict) {
            throw new BookingConflictException(
                    "This hall is already booked for " + dto.getEventDate() + ". Choose another date or hall.");
        }
    }

    private MarriageHallBooking toEntity(HallBookingDTO dto) {
        MarriageHallBooking booking = new MarriageHallBooking();
        booking.setCustomerName(dto.getCustomerName());
        booking.setHallName(dto.getHallName());
        booking.setEventDate(dto.getEventDate());
        booking.setHallCapacity(dto.getHallCapacity());
        booking.setRentAmount(dto.getRentAmount());
        booking.setBookingStatus(dto.getBookingStatus().trim().toUpperCase());
        return booking;
    }

    private HallBookingDTO toDTO(MarriageHallBooking booking) {
        HallBookingDTO dto = new HallBookingDTO();
        dto.setBookingId(booking.getBookingId());
        dto.setCustomerName(booking.getCustomerName());
        dto.setHallName(booking.getHallName());
        dto.setEventDate(booking.getEventDate());
        dto.setHallCapacity(booking.getHallCapacity());
        dto.setRentAmount(booking.getRentAmount());
        dto.setBookingStatus(booking.getBookingStatus());
        return dto;
    }
}
