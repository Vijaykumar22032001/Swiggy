import React from "react";
import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const Body = () => {
  const [restaurantsList, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  console.log("filteredRes", filteredRestaurants)

  const RestaurantCardPromoted = withPromotedLabel(RestaurantCard);

  const handleFilterChange = () => {
    const filtered = restaurantsList.filter((res) => res.info.avgRating > 4.3);
    setFilteredRestaurants(filtered);
  };

  console.log("Filtered Restaurants:", filteredRestaurants);

  const fetchRestaurants = async () => {
    try {
      const data = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.0090951&lng=77.650959&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      const json = await data.json();

      // Accessing the restaurant data from the correct path in the JSON
      const restaurants =
        json?.data?.cards?.find(
          (card) =>
            card?.card?.card?.["@type"] ===
              "type.googleapis.com/swiggy.gandalf.widgets.v2.GridWidget" &&
            card?.card?.card?.id === "restaurant_grid_listing_v2"
        )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

      setRestaurants(restaurants);
      setFilteredRestaurants(restaurants);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleSearch = () => {
    const filtered = restaurantsList.filter((res) => {
      const restaurantName = res.info?.name || "";
      return restaurantName.toLowerCase().includes(searchText.toLowerCase());
    });
    setFilteredRestaurants(filtered);
  };

  return restaurantsList.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            className="search-box"
            type="text"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
        <button className="filter-btn" onClick={handleFilterChange}>
          Top Rated Restaurants
        </button>
      </div>
      <div
        className="res-container"
        style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
      >
        {filteredRestaurants.map((res, index) => {
          // For testing: make first restaurant promoted
          if (index === 0) {
            console.log("Rendering PROMOTED restaurant:", res.info.name);
            return <RestaurantCardPromoted key={res.info.id} resData={res} />;
          } else {
            console.log("Rendering regular restaurant:", res.info.name);
            return <RestaurantCard key={res.info.id} resData={res} />;
          }
        })}
      </div>
    </div>
  );
};

export default Body;
