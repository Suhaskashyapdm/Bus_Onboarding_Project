package com.example.demo.dto;

public class BoardingSequence {
	private int seq;
	private int bookingId;

	public BoardingSequence(int seq, int bookingId) {
		this.seq = seq;
		this.bookingId = bookingId;
	}

	public int getSeq() {
		return seq;
	}

	public void setSeq(int seq) {
		this.seq = seq;
	}

	public int getBookingId() {
		return bookingId;
	}

	public void setBookingId(int bookingId) {
		this.bookingId = bookingId;
	}

}
