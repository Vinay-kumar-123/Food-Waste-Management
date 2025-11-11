// "use client";
// import Link from "next/link";
// import { ReactTyped } from "react-typed";
// export default function Homes() {
//   return (
//     <>
//       <center className="mx-2 p-2 flex justify-center items-center h-[70vh]">
//         <h1 className="text-[45px] font-semibold text-black-600 word-space">
//           Smart Platform for
//           <br />
//           <span className="text-green-600 ">
//             <ReactTyped
//               strings={[
//                 "Smarter Hostel Meal Management",
//                 "Reduced Food Waste",
//                 "Automated Data-Driven Analytics",
//                 "AI-Powered Kitchen Insights",
//               ]}
//               typeSpeed={50}
//               backSpeed={30}
//               loop
//             />
//           </span>
//           <p className="text-[15px] text-gray-600 mt-3 ">
//             A complete digital solution for colleges, hostels, and mess
//             management and <br />
//             Connecting hostels with NGOs to ensure surplus food is safely
//             donated instead of wasted.
//           </p>
//           <div className="flex flex-wrap justify-cente mx-10 p-5 text-white">
//             <div
//               className=" m-5w-[16rem] h-[8rem] md:w-[18rem] md:h-[9rem]
//  bg-gray-600 block rounded-lg"
//             >
//               <h2 className="text-[17px]  font-bold">
//                 Total Hostel/Mess/cantean actively using{" "}
//               </h2>
//               <h1>14</h1>
//             </div>
//             <div
//               className="m-5 pt-4 w-[16rem] h-[8rem] md:w-[18rem] md:h-[9rem]
//  bg-green-600 block rounded-lg"
//             >
//               <h2 className="text-[17px]  font-bold">Food saved from waste </h2>
//               <p>1250 KG</p>
//             </div>
//             <div
//               className="m-5 pt-4 w-[16rem] h-[8rem] md:w-[18rem] md:h-[9rem]
//  bg-yellow-600 block rounded-lg"
//             >
//               <h2 className="text-[17px]  font-bold">
//                 {" "}
//                 Total NGO partners connected{" "}
//               </h2>
//               <h1>5</h1>
//             </div>
//           </div>
//         </h1>
//       </center>
//       <div className=" mx-59 flex flex-wrap  justify-center items-center">
//         <div className="mx-5 w-[16rem] h-[8rem] md:w-[18rem] md:h-[9rem]">
//           <Link href="/Student/Signup">
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 cursor-pointer"
//             >
//               Join as Student
//             </button>
//           </Link>
//         </div>
//         <div className="mx-5 w-65">
//           <Link href="/Hostel/SignupAdmin">
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 cursor-pointer"
//             >
//               Join as Hostel/mess/cantean
//             </button>
//           </Link>
//         </div>
//         <div className="mx-5 w-65">
//           <Link href="/NGO/SignupNgo">
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 cursor-pointer"
//             >
//               Join NGO
//             </button>
//           </Link>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";
import Link from "next/link";
import { ReactTyped } from "react-typed";

export default function Homes() {
  return (
    <>
      {/* 🌟 Hero Section */}
      <div className="relative flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-gray-800 leading-tight">
          Smart Platform for
          <br />
          <span className="text-green-600">
            <ReactTyped
              strings={[
                "Smarter Hostel Meal Management",
                "Reduced Food Waste",
                "Automated Data-Driven Analytics",
                "AI-Powered Kitchen Insights",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </span>
        </h1>

        <p className="text-[14px] md:text-[16px] text-gray-600 mt-4 text-center max-w-2xl">
          A complete digital solution for colleges, hostels, and mess management. <br />
          Connecting hostels with NGOs to ensure surplus food is safely donated instead of wasted.
        </p>

        {/* 📊 Stats Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-4xl px-4">
          <div className="bg-gray-700 text-white p-5 rounded-xl shadow-lg text-center">
            <h2 className="text-lg font-bold">Total Hostels / Mess Active</h2>
            <h1 className="text-3xl font-semibold mt-2">14</h1>
          </div>

          <div className="bg-green-600 text-white p-5 rounded-xl shadow-lg text-center">
            <h2 className="text-lg font-bold">Food Saved from Waste</h2>
            <h1 className="text-3xl font-semibold mt-2">1,250 KG</h1>
          </div>

          <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-lg text-center">
            <h2 className="text-lg font-bold">Total NGO Partners Connected</h2>
            <h1 className="text-3xl font-semibold mt-2">5</h1>
          </div>
        </div>

        {/* 🚀 CTA Buttons */}
        <div className="flex flex-col md:flex-row justify-center items-center mt-10 gap-4 w-full max-w-3xl px-4">
          <Link href="/Student/Signup" className="w-full md:w-auto">
            <button className="w-full md:w-56 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
              Join as Student
            </button>
          </Link>

          <Link href="/Hostel/SignupAdmin" className="w-full md:w-auto">
            <button className="w-full md:w-56 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
              Join as Hostel / Mess / Canteen
            </button>
          </Link>

          <Link href="/NGO/SignupNgo" className="w-full md:w-auto">
            <button className="w-full md:w-56 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
              Join NGO
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
