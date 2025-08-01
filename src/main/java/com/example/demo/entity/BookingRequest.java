package com.example.demo.entity;

import java.util.List;

public class BookingRequest {
	private int bookingId;
	private List<String> seats;

	public BookingRequest(int bookingId, List<String> seats) {
		this.bookingId = bookingId;
		this.seats = seats;
	}

	public int getBookingId() {
		return bookingId;
	}

	public void setBookingId(int bookingId) {
		this.bookingId = bookingId;
	}

	public List<String> getSeats() {
		return seats;
	}

	public void setSeats(List<String> seats) {
		this.seats = seats;
	}

}