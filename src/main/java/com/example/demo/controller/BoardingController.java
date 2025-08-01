package com.example.demo.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.BoardingSequence;
import com.example.demo.entity.BookingRequest;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class BoardingController {

    @PostMapping("/boarding-sequence")
    public List<BoardingSequence> getSequence(@RequestBody List<BookingRequest> bookings) {
        List<BoardingSequence> result = new ArrayList<>();

        bookings.sort((b1, b2) -> {
            int dist1 = averageSeatDistance(b1.getSeats());
            int dist2 = averageSeatDistance(b2.getSeats());

            if (dist1 == dist2) {
                return Integer.compare(b1.getBookingId(), b2.getBookingId());
            }
            return Integer.compare(dist2, dist1); 
        });

        int seq = 1;
        for (BookingRequest b : bookings) {
            result.add(new BoardingSequence(seq++, b.getBookingId()));
        }

        return result;
    }

    private int averageSeatDistance(List<String> seats) {
        int total = 0;
        for (String seat : seats) {
            char rowChar = seat.charAt(0);
            int row = rowChar - 'A' + 1;
            int num = Integer.parseInt(seat.substring(1));
            total += row * 100 + num;
        }
        return total / seats.size();
    }
}
