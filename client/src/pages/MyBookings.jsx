import React, { useState } from "react";
import Title from "../Components/Title";
import { assets, userBookingsDummyData } from "../assets/assets";

const MyBookings = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData);

  return (
    <div className="py-28 md:pb-35 px-4 md:pt-32 md:px-16 lg:px-24 xl:px-32">
      <Title
        align="left"
        title="My Bookings"
        subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks."
      />

      <div className="max-w-6xl mt-8 w-full text-gray-800">
        {/* Header Row */}
        <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3">
          <div>Hotels</div>
          <div>Date & Timings</div>
          <div>Payments</div>
        </div>

        {/* Booking Rows */}
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t"
          >
            {/* Hotel Details */}
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src={booking.room.images[0]}
                alt="hotel-img"
                className="w-full md:w-44 h-32 object-cover rounded shadow"
              />

              <div className="flex flex-col justify-between">
                <div>
                  <p className="font-playfair text-xl text-gray-800">
                    {booking.hotel.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {booking.room.roomType}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                  <img
                    src={assets.locationIcon}
                    alt="location-icon"
                    className="w-4 h-4"
                  />
                  <span>{booking.hotel.address}</span>
                </div>

                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <img
                    src={assets.guestsIcon}
                    alt="guests-icon"
                    className="w-4 h-4"
                  />
                  <span>Guests: {booking.guests}</span>
                </div>

                <p className="text-base font-medium mt-2">
                  Total: ${booking.totalPrice}
                </p>
              </div>
            </div>

            {/* Date and Timing */}
            <div className="flex flex-col md:items-start gap-2 mt-4 md:mt-0">
              <p className="text-gray-500 text-sm">
                <span className="font-medium text-gray-700">Check-in:</span>{" "}
                {new Date(booking.checkInDate).toDateString()}
              </p>
              <p className="text-gray-500 text-sm">
                <span className="font-medium text-gray-700">Check-out:</span>{" "}
                {new Date(booking.checkOutDate).toDateString()}
              </p>
            </div>

            {/* Payment Status */}
            <div className="flex flex-col items-start justify-center">
              <div className="flex items-center gap-2">
                <div
                  className={`h-3 w-3 rounded-full ${
                    booking.isPaid ? "bg-green-500" : "bg-red-500"
                  }`}
                ></div>
                <p
                  className={`text-sm font-medium ${
                    booking.isPaid ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {booking.isPaid ? "Paid" : "Unpaid"}
                </p>
              </div>

              {!booking.isPaid && (
                <button className="px-4 py-1.5 mt-4 text-xs border border-gray-400 rounded-full hover:bg-gray-50 transition-all cursor-pointer">
                  Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
