import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import { CDN_URL } from "../utils/constant";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import useOnLineStatus from "../utils/useOnlineStatus";
import RestaurantCategories from "./RestaurantCategories";

export default function RestaurantMenu() {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

  const onlineStatus = useOnLineStatus;

  // console.log("Res Info: ", resInfo);

  //  useEffect(()=> {
  //     fetchMenu();
  //  }, [])

  //  console.log("resinfo",resInfo);

  //  console.log("resId", resId)

  //  const fetchMenu = async () => {
  //   const res = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=13.0090951&lng=77.650959&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`);
  //   const json = await res.json();
  //   console.log("Swiggy data, ", json, );
  //   setResInfo(json.data);
  //  }

  // Extract restaurant info from menu API response
  const restaurantInfo = resInfo?.cards?.[2]?.card?.card?.info || {};
  const { name, costForTwo, cuisines, avgRating, locality, areaName, city } =
    restaurantInfo;
  const deliveryTime = restaurantInfo?.sla?.deliveryTime;
  const costForTwoMessage = restaurantInfo?.costForTwoMessage;

  // Extract menu items
  const menuCards =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

  const categories = menuCards.filter(
    (card) =>
      card?.card?.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );

  console.log("Categories", categories);

  console.log("Menu Caards", menuCards);
  const itemCategories = menuCards.filter(
    (card) =>
      card?.card?.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );

  console.log("Restaurant Info:", restaurantInfo);
  console.log("Menu Categories:", itemCategories);

  if (resInfo === null) return <Shimmer />;

  if (onlineStatus === true) return <h1>The Device is offline</h1>;

  console.log("Status", onlineStatus);

  return (
    <div className="menu">
      <div
        className="restaurant-info"
        style={{
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "8px",
          marginBottom: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{ margin: "0 0 10px 0", fontSize: "24px", color: "#282c3f" }}
        >
          {name || "Restaurant Name"}
        </h1>
        <h2
          style={{
            margin: "0 0 15px 0",
            fontSize: "16px",
            color: "#7e808c",
            fontWeight: "400",
          }}
        >
          {cuisines?.join(", ") || "Cuisines"}
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            fontSize: "14px",
          }}
        >
          <span>📍 {locality || areaName || city || "Location"}</span>
          <span>⭐ {avgRating || "4.0"} stars</span>
          <span>💰 {costForTwoMessage || costForTwo || "Cost for Two"}</span>
          <span>🕒 {deliveryTime || "30"} mins delivery</span>
        </div>
      </div>

      <div className="menu-items">
        <h2>Menu</h2>
        {itemCategories.map((category, index) => (
          <div key={index} className="menu-category">
            <h3>{category?.card?.card?.title}</h3>
            <div
              className="items"
              style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}
            >
              {category?.card?.card?.itemCards?.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="menu-item-card"
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "15px",
                    width: "300px",
                    backgroundColor: "#fff",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  <div style={{ display: "flex", gap: "15px" }}>
                    <div style={{ flex: 1 }}>
                      <h4
                        style={{
                          margin: "0 0 8px 0",
                          fontSize: "16px",
                          fontWeight: "600",
                        }}
                      >
                        {item?.card?.info?.name}
                      </h4>
                      <p
                        style={{
                          margin: "0 0 8px 0",
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#3d4152",
                        }}
                      >
                        ₹
                        {item?.card?.info?.price / 100 ||
                          item?.card?.info?.defaultPrice / 100}
                      </p>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "12px",
                          color: "#7e808c",
                          lineHeight: "1.3",
                        }}
                      >
                        {item?.card?.info?.description?.substring(0, 120)}
                        {item?.card?.info?.description?.length > 120
                          ? "..."
                          : ""}
                      </p>
                    </div>
                    {item?.card?.info?.imageId && (
                      <div style={{ flexShrink: 0 }}>
                        <img
                          src={CDN_URL + item?.card?.info?.imageId}
                          alt={item?.card?.info?.name}
                          style={{
                            width: "100px",
                            height: "80px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <h1 className="font-bold my-10 text-2xl ">{name}</h1>
      </div>
      {categories.map((category) => (
        <RestaurantCategories data={category.card.card} />
      ))}
    </div>
  );
}
