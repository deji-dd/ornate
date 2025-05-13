// "use client";

// import { useState } from "react";
// import {
//   format,
//   addMonths,
//   subMonths,
//   startOfMonth,
//   endOfMonth,
//   eachDayOfInterval,
//   isSameDay,
//   isSameMonth,
// } from "date-fns";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Clock,
//   Globe,
//   FileText,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// export default function AppointmentScheduler() {
//   const [currentMonth, setCurrentMonth] = useState(new Date());
//   const [selectedDate, setSelectedDate] = useState<Date | null>(null);
//   const [selectedTime, setSelectedTime] = useState<string | null>(null);

//   // Generate array of days for the current month view
//   const monthStart = startOfMonth(currentMonth);
//   const monthEnd = endOfMonth(currentMonth);
//   const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

//   // Available time slots
//   const timeSlots = [
//     "12:00",
//     "12:30",
//     "13:00",
//     "13:30",
//     "14:00",
//     "14:30",
//     "15:00",
//     "15:30",
//     "16:00",
//     "16:30",
//     "17:00",
//     "17:30",
//   ];

//   // Navigate to previous month
//   const prevMonth = () => {
//     setCurrentMonth(subMonths(currentMonth, 1));
//   };

//   // Navigate to next month
//   const nextMonth = () => {
//     setCurrentMonth(addMonths(currentMonth, 1));
//   };

//   // Check if a date should be highlighted (for demo purposes)
//   const isHighlighted = (date: Date) => {
//     // Highlight some dates for demo purposes
//     const day = date.getDate();
//     return (
//       [23, 24, 25, 26, 29, 30].includes(day) && isSameMonth(date, currentMonth)
//     );
//   };

//   // Check if a date is the primary selected date
//   const isPrimarySelected = (date: Date) => {
//     return selectedDate ? isSameDay(date, selectedDate) : false;
//   };

//   // Format the selected date for display
//   const formattedSelectedDate = selectedDate
//     ? format(selectedDate, "EEEE, MMMM d")
//     : "Select a date";

//   return (
//     <div className="w-full max-w-4xl bg-white rounded-xl p-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
//       {/* Left side - Session info */}
//       <div className="lg:col-span-2 flex flex-col gap-4">
//         <div className="flex items-center gap-3">
//           <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
//             <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-300 to-pink-300"></div>
//           </div>
//           <div>
//             <p className="text-gray-500 text-sm">
//               Ornate Mental Health Services
//             </p>
//             <h2 className="text-2xl font-bold">Telehealth Session</h2>
//           </div>
//         </div>

//         <div className="flex items-center gap-2 text-gray-600">
//           <Clock size={18} />
//           <span>60 min</span>
//         </div>

//         <div className="flex items-start gap-2 text-gray-600">
//           <FileText size={18} className="mt-0.5" />
//           <span>Web conferencing details provided upon confirmation.</span>
//         </div>
//       </div>

//       {/* Center - Calendar */}
//       <div className="lg:col-span-3">
//         <h1 className="text-2xl font-bold text-center mb-6">
//           Select a Date & Time
//         </h1>

//         {/* Calendar navigation */}
//         <div className="flex justify-between items-center mb-4">
//           <button
//             onClick={prevMonth}
//             className="p-2 rounded-full hover:bg-gray-100"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <h2 className="text-xl font-medium">
//             {format(currentMonth, "MMMM yyyy")}
//           </h2>
//           <button
//             onClick={nextMonth}
//             className="p-2 rounded-full hover:bg-gray-100"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>

//         {/* Calendar weekdays */}
//         <div className="grid grid-cols-7 mb-2">
//           {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
//             <div
//               key={day}
//               className="text-center text-sm font-medium text-gray-500"
//             >
//               {day}
//             </div>
//           ))}
//         </div>

//         {/* Calendar days */}
//         <div className="grid grid-cols-7 gap-1 mb-6">
//           {monthDays.map((day, i) => {
//             const dayNum = day.getDate();
//             const isHighlightedDay = isHighlighted(day);
//             const isPrimarySelectedDay = isPrimarySelected(day);

//             return (
//               <button
//                 key={i}
//                 onClick={() => setSelectedDate(day)}
//                 className={cn(
//                   "h-10 w-10 rounded-full flex items-center justify-center text-sm mx-auto",
//                   isHighlightedDay &&
//                     !isPrimarySelectedDay &&
//                     "bg-pink-100 text-pink-600 hover:bg-pink-200",
//                   isPrimarySelectedDay && "bg-pink-500 text-white",
//                   !isHighlightedDay &&
//                     !isPrimarySelectedDay &&
//                     "hover:bg-gray-100",
//                 )}
//               >
//                 {dayNum}
//               </button>
//             );
//           })}
//         </div>

//         {/* Time zone selector */}
//         <div className="mb-6">
//           <p className="text-gray-700 mb-2">Time zone</p>
//           <Select defaultValue="cet">
//             <SelectTrigger className="w-full">
//               <div className="flex items-center gap-2">
//                 <Globe size={16} />
//                 <SelectValue placeholder="Select timezone" />
//               </div>
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="cet">
//                 Central European Time (2:11pm)
//               </SelectItem>
//               <SelectItem value="est">
//                 Eastern Standard Time (8:11am)
//               </SelectItem>
//               <SelectItem value="pst">
//                 Pacific Standard Time (5:11am)
//               </SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Selected date display */}
//         <div className="mb-4">
//           <h3 className="text-lg font-medium">{formattedSelectedDate}</h3>
//         </div>

//         {/* Time slots */}
//         {selectedDate && (
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
//             {timeSlots.map((time) => (
//               <button
//                 key={time}
//                 onClick={() => setSelectedTime(time)}
//                 className={cn(
//                   "py-2 px-4 border rounded-md text-center",
//                   selectedTime === time
//                     ? "border-pink-500 bg-pink-50 text-pink-600"
//                     : "border-gray-200 hover:border-pink-200 hover:bg-pink-50",
//                 )}
//               >
//                 {time}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Schedule button */}
//         <Button
//           className="w-full bg-pink-500 hover:bg-pink-600 text-white py-6 rounded-full"
//           disabled={!selectedDate || !selectedTime}
//         >
//           Schedule appointment
//         </Button>

//         {/* Contact info */}
//         <p className="text-center text-gray-600 mt-6">
//           Have questions before booking? Reach out to us at
//           email@ornatehealth.com or call [phone number].
//         </p>
//       </div>
//     </div>
//   );
// }
export default function Home() {
  return <div></div>;
}
