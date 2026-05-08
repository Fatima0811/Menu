import { useState, useMemo, useEffect } from "react";
function App() {
  const restaurants = [
    {
      id: 1,
      name: "Blessings Caribbean Cuisine",
      cuisine: "Caribbean",
      location: "London",
      rating: 4,
      menu: [
        { name: "Jerk Chicken", price: "$12" },
        { name: "Rice & Peas", price: "$8" },
        { name: "Caribbean Curry", price: "$10" }
      ]
    },
    {
      id: 2,
      name: "Blossom House",
      cuisine: "Chinese",
      location: "Croydon",
      rating: 5,
      menu: [
        { name: "Chicken Chowmein", price: "$9" },
        { name: "Spring Rolls", price: "$5" },
        { name: "Hot & Sour Soup", price: "$6" }
      ]
    },
    {
      id: 3,
      name: "Blue Bay Mediterranean",
      cuisine: "Pizza",
      location: "Blyth",
      rating: 5,
      menu: [
        { name: "Pepperoni Pizza", price: "$14" },
        { name: "Cheese Pizza", price: "$11" },
        { name: "Garlic Bread", price: "$4" }
      ]
    },
    { id: 1, name: "Blessings Caribbean Cuisine", cuisine: "Caribbean", location: "London", rating: 4 },
    { id: 2, name: "Blossom House", cuisine: "Chinese", location: "Croydon", rating: 5 },
    { id: 3, name: "Blue Bay Mediterranean", cuisine: "Pizza", location: "Blyth", rating: 5 },
    { id: 4, name: "Bloxwich Balti", cuisine: "Curry", location: "Bloxwich", rating: 5 },
    { id: 5, name: "Blue Bell", cuisine: "Chinese", location: "Birkenhead", rating: 5 },
    { id: 6, name: "Blue Bay", cuisine: "Fish & Chips", location: "Glasgow", rating: 5 },
    { id: 7, name: "Blue Bengal Restaurant", cuisine: "Curry", location: "Kent", rating: 5 },
    { id: 8, name: "Blue Breeze Fish Bar", cuisine: "Seafood", location: "Liverpool", rating: 4 },
    { id: 9, name: "Spice Garden", cuisine: "Indian", location: "Manchester", rating: 5 },
    { id: 10, name: "Pizza Delight", cuisine: "Pizza", location: "Leeds", rating: 4 },
    { id: 11, name: "Burger Point", cuisine: "Fast Food", location: "Birmingham", rating: 4 },
    { id: 12, name: "Sushi World", cuisine: "Japanese", location: "Tokyo", rating: 5 },
    { id: 13, name: "Italian Corner", cuisine: "Italian", location: "Rome", rating: 4 },
    { id: 14, name: "Tandoori Flames", cuisine: "Indian", location: "Lahore", rating: 5 },
    { id: 15, name: "Arabian Nights", cuisine: "Arabic", location: "Dubai", rating: 4 },
    { id: 16, name: "BBQ Station", cuisine: "BBQ", location: "Karachi", rating: 5 },
    { id: 17, name: "Royal Biryani", cuisine: "Pakistani", location: "Islamabad", rating: 5 },
    { id: 18, name: "Thai Express", cuisine: "Thai", location: "Bangkok", rating: 4 },
    { id: 19, name: "Dragon Wok", cuisine: "Chinese", location: "Beijing", rating: 5 },
    { id: 20, name: "French Bite", cuisine: "French", location: "Paris", rating: 4 },
    { id: 21, name: "Taco Fiesta", cuisine: "Mexican", location: "Mexico City", rating: 4 },
    { id: 22, name: "Kebab House", cuisine: "Turkish", location: "Istanbul", rating: 5 },
    { id: 23, name: "Hot Wings", cuisine: "Fast Food", location: "New York", rating: 3 },
    { id: 24, name: "Noodle Hub", cuisine: "Asian", location: "Singapore", rating: 5 },
    { id: 25, name: "Green Bowl", cuisine: "Healthy", location: "Sydney", rating: 4 },
    { id: 26, name: "Pasta Mania", cuisine: "Italian", location: "Milan", rating: 5 },
    { id: 27, name: "Sea Pearl", cuisine: "Seafood", location: "Maldives", rating: 5 },
    { id: 28, name: "Curry Palace", cuisine: "Indian", location: "Delhi", rating: 5 },
    { id: 29, name: "Desi Dhaba", cuisine: "Pakistani", location: "Faisalabad", rating: 4 },
    { id: 30, name: "Steak Arena", cuisine: "Steak", location: "Texas", rating: 5 },
    { id: 31, name: "Cafe Mocha", cuisine: "Cafe", location: "Toronto", rating: 4 },
    { id: 32, name: "Wrap City", cuisine: "Wraps", location: "Berlin", rating: 4 },
    { id: 33, name: "The Burger Lab", cuisine: "Fast Food", location: "Chicago", rating: 5 },
    { id: 34, name: "Ocean Grill", cuisine: "Seafood", location: "California", rating: 4 },
    { id: 35, name: "Sizzling Pot", cuisine: "Hotpot", location: "Seoul", rating: 5 },
    { id: 36, name: "Bombay Express", cuisine: "Indian", location: "Mumbai", rating: 5 },
    { id: 37, name: "Street Tacos", cuisine: "Mexican", location: "Los Angeles", rating: 4 },
    { id: 38, name: "Cheese Crust", cuisine: "Pizza", location: "Naples", rating: 5 },
    { id: 39, name: "Taste of Punjab", cuisine: "Pakistani", location: "Gujranwala", rating: 4 },
    { id: 40, name: "Mughal Darbar", cuisine: "Mughlai", location: "Hyderabad", rating: 5 },
    { id: 41, name: "Fire Wok", cuisine: "Chinese", location: "Shanghai", rating: 4 },
    { id: 42, name: "Cafe Aroma", cuisine: "Cafe", location: "Melbourne", rating: 5 },
    { id: 43, name: "Golden Spoon", cuisine: "Continental", location: "Dubai", rating: 4 },
    { id: 44, name: "Chai Station", cuisine: "Cafe", location: "Lahore", rating: 5 },
    { id: 45, name: "Tokyo Bites", cuisine: "Japanese", location: "Osaka", rating: 5 },
    { id: 46, name: "Peking Duck House", cuisine: "Chinese", location: "Hong Kong", rating: 5 },
    { id: 47, name: "Karachi BBQ", cuisine: "BBQ", location: "Karachi", rating: 4 },
    { id: 48, name: "Royal Taste", cuisine: "Pakistani", location: "Multan", rating: 5 },
    { id: 49, name: "Food Fusion", cuisine: "Fusion", location: "London", rating: 4 },
    { id: 50, name: "Dine Heaven", cuisine: "Continental", location: "Manchester", rating: 5 }
  ];


  const [search, setSearch] = useState("");
  const [rating, setRating] = useState(0);
  const [cuisine, setCuisine] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const restaurantsPerPage = 9;

  const cuisines = [
    "All",
    ...new Set(restaurants.map((restaurant) => restaurant.cuisine))
  ];

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(search.toLowerCase());

      const matchesRating = restaurant.rating >= rating;

      const matchesCuisine =
        cuisine === "All" || restaurant.cuisine === cuisine;

      return matchesSearch && matchesRating && matchesCuisine;
    });
  }, [search, rating, cuisine]);

  const totalPages = Math.ceil(filteredRestaurants.length / restaurantsPerPage);

  const currentRestaurants = filteredRestaurants.slice(
    (currentPage - 1) * restaurantsPerPage,
    currentPage * restaurantsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, rating, cuisine]);

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === "ArrowRight" && currentPage < totalPages) {
        setCurrentPage((prev) => prev + 1);
      }

      if (event.key === "ArrowLeft" && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      }
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentPage, totalPages]);

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <nav className="bg-[#07122B] text-white px-10 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold">
            G
          </div>
          <h1 className="text-2xl font-bold">GeekFoods</h1>
        </div>

        <ul className="hidden md:flex gap-8 text-sm font-semibold">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">Quote</li>
          <li className="hover:text-blue-400 cursor-pointer">Restaurants</li>
          <li className="hover:text-blue-400 cursor-pointer">Foods</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>

        <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition-all">
          Get Started
        </button>
      </nav>

      <div className="p-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2 w-full md:w-72 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex gap-4 flex-wrap">
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="border border-gray-300 rounded-md px-4 py-2"
            >
              {cuisines.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2">
              <label className="font-semibold">Minimum Rating:</label>
              <input
                type="number"
                min="0"
                max="5"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="border border-gray-300 rounded-md px-3 py-2 w-20"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentRestaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-all duration-300"
            >
              <div className="p-5 border-b border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-bold text-gray-800">
                    {restaurant.name}
                  </h2>

                  <span className="text-yellow-500 text-lg font-bold">
                    {renderStars(restaurant.rating)}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mb-2">
                  📍 {restaurant.location}
                </p>
              </div>

              <div className="p-5 bg-gray-50">
                <p className="text-green-600 font-semibold mb-3">
                  🍴 {restaurant.cuisine}
                </p>

                <button
                  onClick={() => setSelectedRestaurant(restaurant)}
                  className="text-blue-600 hover:underline font-medium"
                >
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-3 mt-10 flex-wrap">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
          >
            Previous
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-white border"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400"
          >
            Next
          </button>
        </div>

        <div className="text-center mt-6 text-gray-600">
          <p>
            Use Keyboard Arrow Keys ⬅️ ➡️ to Navigate Between Pages
          </p>
        </div>
      </div>

        {selectedRestaurant && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative shadow-2xl">
              <button
                onClick={() => setSelectedRestaurant(null)}
                className="absolute top-4 right-4 text-2xl font-bold text-gray-600 hover:text-red-500"
              >
                ×
              </button>

              <h2 className="text-3xl font-bold mb-2 text-gray-800">
                {selectedRestaurant.name}
              </h2>

              <p className="text-gray-500 mb-5">
                📍 {selectedRestaurant.location}
              </p>

              <div className="space-y-4">
                {selectedRestaurant.menu?.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b pb-3"
                  >
                    <h3 className="font-semibold text-lg text-gray-700">
                      {item.name}
                    </h3>

                    <span className="font-bold text-orange-500">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedRestaurant(null)}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
              >
                Close Menu
              </button>
            </div>
          </div>
        )}
      </div>
);
}

export default App;