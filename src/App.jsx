import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./Card";

const App = () => {
  const [bdata, setBdata] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const getData = async () => {
      try {
        const { data } = await axios.get("https://fakestoreapi.com/products");
        setBdata(data);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);

  const perPage = 4;
  const startIndex = page * perPage;
  const endIndex = startIndex + perPage;
  const paginatedData = bdata.slice(startIndex, endIndex);

  return (
    <div>
      {/* Header */}
      <div className="bg-amber-400 h-[50px] flex items-center justify-center">
        <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-center">
          this is component
        </h1>
      </div>

      {/* Card Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center p-5 bg-amber-200">
        {paginatedData.map((element, index) => (
          <Card {...element} key={index} />
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex justify-center space-x-4 p-4">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0} 
          className={`px-4 py-2 rounded ${
            page === 0
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-700"
          }`}
        >
          Previous
        </button>

        <button
          onClick={() =>
            setPage((prev) =>
              endIndex < bdata.length ? prev + 1 : prev
            )
          }
          disabled={endIndex >= bdata.length}
          className={`px-4 py-2 rounded ${
            endIndex >= bdata.length
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
