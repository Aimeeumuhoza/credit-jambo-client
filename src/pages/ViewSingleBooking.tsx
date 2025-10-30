// import { useParams, useNavigate } from "react-router-dom";
// import { bookings } from "../Data/dasboardData"; // Adjust path as needed
// import { ArrowLeft } from "lucide-react";

// const ViewSingleBooking = () => {
//   const { id } = useParams(); // Get booking ID from URL
//   const navigate = useNavigate();
//   const booking = bookings.find((b) => b.id === id);

//   // If booking not found, show a message
//   if (!booking) {
//     return (
//       <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center">
//         <div className="bg-white p-6 rounded-lg shadow-md">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Booking Not Found
//           </h2>
//           <button
//             onClick={() => navigate("/dashboard/list")}
//             className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200"
//           >
//             <ArrowLeft size={18} className="mr-2" />
//             Back to All Bookings
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full min-h-screen bg-gray-100 overflow-hidden">
//       <div className="flex flex-col w-full ml-0 xs:ml-16 md:ml-6 mb-10 pt-6 xs:pt-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-3xl mx-auto w-full">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-6">
//             <h1 className="text-2xl font-bold text-gray-800">
//               Booking Details
//             </h1>
//             <button
//               onClick={() => navigate("/dashboard/list")}
//               className="inline-flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200"
//             >
//               <ArrowLeft size={18} className="mr-2" />
//               Back
//             </button>
//           </div>

//           {/* Booking Information */}
//           <div className="bg-white shadow-md rounded-lg p-6 space-y-6">
//             {/* Customer Details */}
//             <section>
//               <h2 className="text-lg font-semibold text-gray-800 mb-4">
//                 Customer Information
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Name
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.user.name}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Phone
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.user.phone}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Email
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.user.email}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     License
//                   </label>
//                   <p className="mt-1 text-gray-800">
//                     {booking.user.license || "N/A"}
//                   </p>
//                 </div>
//               </div>
//             </section>

//             {/* Car Details */}
//             <section>
//               <h2 className="text-lg font-semibold text-gray-800 mb-4">
//                 Car Information
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Car Name
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.car.carName}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Model
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.car.model}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Price
//                   </label>
//                   <p className="mt-1 text-gray-800">
//                     ${booking.car.price.toLocaleString()}
//                   </p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Status
//                   </label>
//                   <p className="mt-1">
//                     <span
//                       className={`px-2 py-1 rounded-full text-xs ${
//                         booking.car.isBooked
//                           ? "bg-red-100 text-red-800"
//                           : "bg-green-100 text-green-800"
//                       }`}
//                     >
//                       {booking.car.isBooked ? "Booked" : "Available"}
//                     </span>
//                   </p>
//                 </div>
//               </div>
//               {/* Car Images */}
//               <div className="mt-4">
//                 <label className="block text-sm font-medium text-gray-600 mb-2">
//                   Images
//                 </label>
//                 <div className="flex flex-wrap gap-2">
//                   {booking.car.images.map((image, index) => (
//                     <img
//                       key={index}
//                       src={image}
//                       alt={`${booking.car.carName} ${index + 1}`}
//                       className="w-20 h-20 object-cover rounded-md border border-gray-200"
//                       onError={(e) => {
//                         e.currentTarget.src =
//                           "https://via.placeholder.com/80?text=Image+Not+Found";
//                       }}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </section>

//             {/* Booking Details */}
//             <section>
//               <h2 className="text-lg font-semibold text-gray-800 mb-4">
//                 Booking Information
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Date
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.date}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Time
//                   </label>
//                   <p className="mt-1 text-gray-800">{booking.time}</p>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-600">
//                     Created At
//                   </label>
//                   <p className="mt-1 text-gray-800">
//                     {new Date(booking.createdAt).toLocaleString()}
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewSingleBooking;