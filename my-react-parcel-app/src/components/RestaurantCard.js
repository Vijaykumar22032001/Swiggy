import React from "react";
import resObject from "../utils/mockdata";
import { CDN_URL } from "../utils/constant";
import { Link } from "react-router-dom";

const styleCard = {
  backgroundColor: "#f0f0f0",
};
const RestaurantCard = ({ resData }) => {
  console.log(resData);
  return (
    <Link
      to={"/restaurant/" + (resData.info?.id || resData.id)}
      className="bg-red-500"
    >
      <div className="res-card " style={styleCard}>
        <img
          className="res-logo"
          src={
            CDN_URL +
            (resData.info?.cloudinaryImageId || resData.cloudinaryImageId)
          }
        />
        <h3>{resData.info?.name || resData.name}</h3>
        <h4>
          {resData.info?.cuisines?.join("-") || resData.cuisines?.join("-")}
        </h4>
        <h4>{resData.info?.avgRating || resData.avgRating}</h4>
        <h4>{resData.info?.sla?.deliveryTime || resData.sla?.deliveryTime}</h4>
        <h4>{resData.info?.costForTwo || resData.costForTwo}</h4>
      </div>
    </Link>
  );

  // Higher Order Component (HOC)//
  //input => RestaurantCard => output => promotes restaurant card
};
export const withPromotedLabel = (WrappedComponent) => {
  return (props) => { // This is the new functional component returned by the HOC
    console.log("HOC withPromotedLabel is being rendered!");
    return (
      <div className="promoted-card-container"> {/* Added a class for potential styling */}
        <label className="promoted-label">Promoted</label> {/* Added a class for potential styling */}
        <WrappedComponent {...props} />
      </div>
    );
  };
};
export default RestaurantCard;
